import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User, sendEmailVerification } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CHAPTER_BY_ID,
  getOriginalQuestion,
  hasQuestionOverride,
} from '../data';
import {
  QUESTION_ISSUE_LABELS,
  Question,
  QuestionReport,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../types/ncert';
import { SaveQuestionOverrideInput } from '../utils/cloudSync';

interface AdminQuestionEditorModalProps {
  question: Question | null;
  report?: QuestionReport | null;
  authUser?: User | null;
  onRefreshAuthUser?: () => Promise<void>;
  onClose: () => void;
  onSaveOverride: (
    input: SaveQuestionOverrideInput,
    linkedReportId?: string
  ) => Promise<void>;
  onRevertOverride: (questionId: string) => Promise<void>;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const AdminQuestionEditorModal: React.FC<
  AdminQuestionEditorModalProps
> = ({
  question,
  report,
  authUser,
  onRefreshAuthUser,
  onClose,
  onSaveOverride,
  onRevertOverride,
}) => {
  const [prompt, setPrompt] = useState('');
  const [assertion, setAssertion] = useState('');
  const [reason, setReason] = useState('');
  const [options, setOptions] = useState<string[]>([]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [ncertRef, setNcertRef] = useState('');
  const [explanation, setExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [reverting, setReverting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifySentMsg, setVerifySentMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!question) return;
    setPrompt(question.prompt || '');
    setAssertion(question.assertion || '');
    setReason(question.reason || '');
    setOptions([...question.options]);
    setCorrectIndex(question.correctIndex);
    setNcertRef(question.ncertRef || '');
    setExplanation(question.explanation || '');
    setSaving(false);
    setReverting(false);
    setErrorMsg(null);
    setVerifySentMsg(null);
  }, [question]);

  if (!question) return null;

  const chapter = CHAPTER_BY_ID[question.chapterId];
  const chapterLabel = chapter
    ? `${SUBJECT_LABELS[chapter.subject ?? 'zoology']} · Ch. ${chapter.code} · ${chapter.title}`
    : question.chapterId;
  const isOverridden = hasQuestionOverride(question.id);
  const originalQuestion = getOriginalQuestion(question.id);

  const handleOptionChange = (idx: number, value: string) => {
    setOptions((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  const handleLoadFactoryValuesToForm = () => {
    if (!originalQuestion) return;
    setPrompt(originalQuestion.prompt || '');
    setAssertion(originalQuestion.assertion || '');
    setReason(originalQuestion.reason || '');
    setOptions([...originalQuestion.options]);
    setCorrectIndex(originalQuestion.correctIndex);
    setNcertRef(originalQuestion.ncertRef || '');
    setExplanation(originalQuestion.explanation || '');
    setErrorMsg(null);
  };

  const handleSendVerifyEmail = async () => {
    if (!authUser) return;
    setVerifyBusy(true);
    setErrorMsg(null);
    try {
      await sendEmailVerification(authUser);
      setVerifySentMsg(
        `Verification link sent to ${authUser.email}. Open your inbox, click the link, then tap "I Verified — Refresh".`
      );
    } catch {
      setErrorMsg(
        'Could not send verification email right now. You can also sign in with Google for instant verification.'
      );
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleCheckVerified = async () => {
    if (!onRefreshAuthUser) return;
    setVerifyBusy(true);
    setErrorMsg(null);
    try {
      await onRefreshAuthUser();
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const finalPrompt =
      question.section === 'ar' && (assertion.trim() || reason.trim())
        ? prompt.trim() ||
          `Assertion (A): ${assertion.trim()}\nReason (R): ${reason.trim()}`
        : prompt.trim();

    if (!finalPrompt) {
      setErrorMsg('Question statement cannot be empty.');
      return;
    }

    if (options.some((o) => !o.trim())) {
      setErrorMsg('Every answer option must have non-empty text.');
      return;
    }

    setSaving(true);
    try {
      await onSaveOverride(
        {
          questionId: question.id,
          chapterId: question.chapterId,
          section: question.section,
          prompt: finalPrompt,
          assertion: assertion.trim(),
          reason: reason.trim(),
          options: options.map((o) => o.trim()),
          correctIndex,
          ncertRef: ncertRef.trim(),
          explanation: explanation.trim(),
        },
        report?.id
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not publish question fix right now.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRevert = async () => {
    if (!isOverridden || reverting || saving) return;
    setReverting(true);
    setErrorMsg(null);
    try {
      await onRevertOverride(question.id);
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not revert override right now.'
      );
    } finally {
      setReverting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px] overflow-y-auto"
        onClick={() => !saving && !reverting && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-2xl rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6 space-y-5 shadow-2xl my-8 max-h-[92vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Live Question Editor · Syncs to All Students</span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                Fix &amp; Publish Question ({SECTION_SHORT_LABELS[question.section]} Q.{question.number})
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-mono">
                {chapterLabel} · ID: {question.id}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={saving || reverting}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Unverified Admin Email Notice (if signed in via Email/Password without verifying yet) */}
          {authUser && !authUser.emailVerified && (
            <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    One-time Admin Email Verification Required for Online Publishing
                  </p>
                  <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                    Firestore security requires{' '}
                    <span className="font-mono font-medium">{authUser.email}</span> to be
                    verified before publishing live fixes to students. Click{' '}
                    <strong>Send Verification Link</strong> below (or sign in with{' '}
                    <strong>Continue with Google</strong>).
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
                {onRefreshAuthUser && (
                  <button
                    type="button"
                    onClick={handleCheckVerified}
                    disabled={verifyBusy}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#18181C] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1F1F24] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>I Verified — Refresh</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Student Report Reference Banner (when launched from Admin Reports) */}
          {report && (
            <div className="p-4 rounded-xl border border-amber-500/35 bg-amber-500/10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>
                    Student Report ({QUESTION_ISSUE_LABELS[report.issueType]}) by{' '}
                    {report.reporterName}
                  </span>
                </span>
                {report.suggestedOptionIndex >= 0 &&
                  report.suggestedOptionIndex < options.length && (
                    <button
                      type="button"
                      onClick={() => setCorrectIndex(report.suggestedOptionIndex)}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>
                        Set Answer Key to Student&apos;s Option (
                        {question.section === 'liners'
                          ? options[report.suggestedOptionIndex]
                          : OPTION_LETTERS[report.suggestedOptionIndex]}
                        )
                      </span>
                    </button>
                  )}
              </div>
              <p className="text-xs text-amber-950 dark:text-amber-100 leading-relaxed whitespace-pre-line">
                &ldquo;{report.suggestion}&rdquo;
              </p>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Prompt or Assertion / Reason */}
            {question.section === 'ar' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Assertion (A)
                  </label>
                  <textarea
                    rows={2}
                    value={assertion}
                    onChange={(e) => setAssertion(e.target.value)}
                    maxLength={1000}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Reason (R)
                  </label>
                  <textarea
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    maxLength={1000}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Question Statement / Prompt
                </label>
                <textarea
                  rows={3}
                  required
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  maxLength={2000}
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                />
              </div>
            )}

            {/* Options & Correct Answer Key Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Options &amp; Correct Answer Key (tap badge to set correct key)
                </label>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  Correct Key:{' '}
                  {question.section === 'liners'
                    ? options[correctIndex] ?? `Option ${correctIndex + 1}`
                    : `Option (${OPTION_LETTERS[correctIndex] ?? correctIndex + 1})`}
                </span>
              </div>

              <div className="space-y-2">
                {options.map((opt, idx) => {
                  const isCorrect = idx === correctIndex;
                  const badgeText =
                    question.section === 'liners'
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
                        title="Click to set as Correct Answer Key"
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
                        value={opt}
                        onChange={(e) => handleOptionChange(idx, e.target.value)}
                        maxLength={600}
                        disabled={question.section === 'liners'}
                        className="flex-1 px-2.5 py-1.5 text-xs sm:text-sm rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 disabled:opacity-75"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* NCERT Reference & Explanation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  NCERT Page / Year Reference (Optional)
                </label>
                <input
                  type="text"
                  value={ncertRef}
                  onChange={(e) => setNcertRef(e.target.value)}
                  maxLength={240}
                  placeholder="e.g., NCERT Class XI p.18 or NEET 2023"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  NCERT Explanation / Solution
                </label>
                <textarea
                  rows={3}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  maxLength={3000}
                  placeholder="Explain why the answer is correct according to NCERT..."
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-3 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y"
                />
              </div>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-zinc-200/80 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-2">
                {isOverridden ? (
                  <button
                    type="button"
                    onClick={handleRevert}
                    disabled={saving || reverting}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-red-500/40 text-red-600 dark:text-red-400 hover:bg-red-500/10 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {reverting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <RotateCcw className="w-3.5 h-3.5" />
                    )}
                    <span>Revert to Factory Original</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleLoadFactoryValuesToForm}
                    disabled={saving}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Form</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={saving || reverting}
                  className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || reverting}
                  className="px-4 py-2 text-xs font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {report
                      ? 'Save Live Fix & Mark Resolved'
                      : 'Save Live Fix & Publish'}
                  </span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
