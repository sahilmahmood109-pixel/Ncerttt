import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  LogIn,
  Send,
  X,
} from 'lucide-react';
import { CHAPTER_BY_ID } from '../data';
import {
  QUESTION_ISSUE_LABELS,
  Question,
  QuestionIssueType,
  SECTION_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../types/ncert';
import { SubmitQuestionReportInput } from '../utils/cloudSync';
import { TextbookText } from './TextbookText';

interface ReportQuestionModalProps {
  question: Question | null;
  authUser: User | null;
  onClose: () => void;
  onRequestSignIn: () => void;
  onSubmitReport: (input: SubmitQuestionReportInput) => Promise<void>;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function formatOptionLabel(q: Question, idx: number): string {
  if (q.section === 'liners') {
    return q.options[idx] ?? '';
  }
  return `(${OPTION_LETTERS[idx] ?? idx + 1}) ${q.options[idx] ?? ''}`;
}

function getFullQuestionPrompt(q: Question): string {
  if (q.section === 'ar' && q.assertion && q.reason) {
    return `Assertion (A): ${q.assertion}\nReason (R): ${q.reason}`;
  }
  return q.prompt;
}

export const ReportQuestionModal: React.FC<ReportQuestionModalProps> = ({
  question,
  authUser,
  onClose,
  onRequestSignIn,
  onSubmitReport,
}) => {
  const [issueType, setIssueType] = useState<QuestionIssueType>('wrong-answer');
  const [suggestedOptionIndex, setSuggestedOptionIndex] = useState<number>(-1);
  const [suggestion, setSuggestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (question) {
      setIssueType('wrong-answer');
      setSuggestedOptionIndex(-1);
      setSuggestion('');
      setErrorMessage(null);
      setSubmitting(false);
    }
  }, [question?.id]);

  if (!question) return null;

  const chapter = CHAPTER_BY_ID[question.chapterId];
  const chapterTitle = chapter
    ? `${SUBJECT_LABELS[chapter.subject ?? 'zoology']} · Ch. ${chapter.code} · ${chapter.shortTitle}`
    : question.chapterId;

  const currentAnswerText = formatOptionLabel(question, question.correctIndex);
  const fullPrompt = getFullQuestionPrompt(question);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      onRequestSignIn();
      return;
    }

    const trimmed = suggestion.trim();
    if (trimmed.length < 3) {
      setErrorMessage('Please describe what is misprinted and what the correct answer/text should be.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    try {
      await onSubmitReport({
        questionId: question.id,
        chapterId: question.chapterId,
        chapterTitle,
        section: question.section,
        questionNumber: question.number,
        questionPrompt: question.plainPrompt || fullPrompt,
        currentAnswerText,
        issueType,
        suggestedOptionIndex,
        suggestion: trimmed.slice(0, 1500),
      });
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not submit report right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[1px]"
        onClick={() => !submitting && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6 space-y-4 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Report Misprint / Suggest Correction</span>
              </div>
              <h2 className="mt-1 text-base font-black text-zinc-900 dark:text-zinc-100">
                {chapterTitle} · {SECTION_SHORT_LABELS[question.section]} Q.{question.number}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Your correction report is sent privately to the Admin for review.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              aria-label="Close report modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Printed Question Snapshot */}
          <div className="p-3.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#18181C] space-y-2 text-xs">
            <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              Printed Question ({question.id})
            </p>
            <div className="text-zinc-900 dark:text-zinc-100 leading-relaxed whitespace-pre-line line-clamp-4">
              <TextbookText text={fullPrompt} />
            </div>
            <div className="text-emerald-700 dark:text-emerald-400 font-medium pt-1 border-t border-zinc-200/70 dark:border-zinc-800">
              Currently Marked Answer:{' '}
              {question.section === 'liners' ? (
                <TextbookText text={question.options[question.correctIndex] ?? ''} inline />
              ) : (
                <>
                  ({OPTION_LETTERS[question.correctIndex] ?? question.correctIndex + 1}){' '}
                  <TextbookText text={question.options[question.correctIndex] ?? ''} inline />
                </>
              )}
            </div>
          </div>

          {!authUser ? (
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-3">
              <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                Please sign in with your account to submit a question correction report to the Admin.
              </p>
              <button
                type="button"
                onClick={onRequestSignIn}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white text-xs font-extrabold active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In to Report Question</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
                  {errorMessage}
                </div>
              )}

              {/* Issue Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  What is wrong in this question?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {(Object.keys(QUESTION_ISSUE_LABELS) as QuestionIssueType[]).map(
                    (typeKey) => {
                      const active = issueType === typeKey;
                      return (
                        <button
                          key={typeKey}
                          type="button"
                          onClick={() => setIssueType(typeKey)}
                          className={`px-3 py-2 rounded-xl border-2 border-b-[3px] text-left text-xs font-extrabold active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                            active
                              ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                              : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                          }`}
                        >
                          {QUESTION_ISSUE_LABELS[typeKey]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Suggested Correct Option Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Which option should be the correct answer? (Optional)
                </label>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setSuggestedOptionIndex(-1)}
                    className={`w-full px-3 py-2 rounded-xl border-2 border-b-[3px] text-left text-xs active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                      suggestedOptionIndex === -1
                        ? 'border-zinc-700 dark:border-zinc-300 border-b-zinc-900 dark:border-b-zinc-500 bg-zinc-900/5 dark:bg-zinc-100/10 font-extrabold text-zinc-900 dark:text-zinc-100'
                        : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    Keep current option / Text or printing correction only
                  </button>

                  {question.options.map((opt, idx) => {
                    const isPicked = suggestedOptionIndex === idx;
                    const isCurrentCorrect = idx === question.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSuggestedOptionIndex(idx)}
                        className={`w-full px-3 py-2 rounded-xl border-2 border-b-[3px] text-left text-xs active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-between gap-2 cursor-pointer ${
                          isPicked
                            ? 'border-emerald-500 border-b-emerald-600 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-extrabold'
                            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span className="truncate">
                          {question.section === 'liners' ? (
                            <TextbookText text={opt} inline />
                          ) : (
                            <>
                              ({OPTION_LETTERS[idx] ?? idx + 1}) <TextbookText text={opt} inline />
                            </>
                          )}
                        </span>
                        <span className="shrink-0 font-mono text-[10px]">
                          {isPicked ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="w-3 h-3" />
                              Suggested
                            </span>
                          ) : isCurrentCorrect ? (
                            <span className="text-zinc-400">Current Key</span>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Correction Suggestion */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="question-correction-suggestion"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Explain what is wrong &amp; what the correct NCERT line/answer is
                  </label>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {suggestion.length}/1500
                  </span>
                </div>
                <textarea
                  id="question-correction-suggestion"
                  required
                  rows={4}
                  maxLength={1500}
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  placeholder="Example: Option (B) should be correct instead of (A) according to NCERT Class XI page 18, or there is a typo in the formula..."
                  className="w-full p-3 text-xs sm:text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 resize-y leading-relaxed"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || suggestion.trim().length < 3}
                  className="px-4 py-2 text-xs font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{submitting ? 'Sending Report...' : 'Submit Report to Admin'}</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
