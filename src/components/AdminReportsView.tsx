import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { User, sendEmailVerification } from 'firebase/auth';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Eye,
  Loader2,
  MailCheck,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CHAPTER_BY_ID, QUESTION_BY_ID, hasQuestionOverride } from '../data';
import {
  ADMIN_EMAIL,
  QUESTION_ISSUE_LABELS,
  Question,
  QuestionIssueType,
  QuestionReport,
  QuestionReportStatus,
  SECTION_SHORT_LABELS,
  SectionType,
} from '../types/ncert';
import { formatShortDate } from '../utils/storage';
import { TextbookText } from './TextbookText';

interface AdminReportsViewProps {
  authUser: User | null;
  reports: QuestionReport[];
  overrideVersion: number;
  onUpdateStatus: (reportId: string, status: QuestionReportStatus) => Promise<void>;
  onUpdateAdminNote: (reportId: string, adminNote: string) => Promise<void>;
  onDeleteReport: (reportId: string) => Promise<void>;
  onEditQuestion: (question: Question, report: QuestionReport) => void;
  onQuickApplySuggestedOption: (report: QuestionReport) => Promise<void>;
  onOpenQuestionInPractice: (
    chapterId: string,
    section: SectionType | 'all',
    questionId: string
  ) => void;
  onRefreshAuthUser: () => Promise<void>;
  onNotify: (msg: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const AdminReportsView: React.FC<AdminReportsViewProps> = ({
  authUser,
  reports,
  overrideVersion,
  onUpdateStatus,
  onUpdateAdminNote,
  onDeleteReport,
  onEditQuestion,
  onQuickApplySuggestedOption,
  onOpenQuestionInPractice,
  onRefreshAuthUser,
  onNotify,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | QuestionReportStatus>('all');
  const [issueFilter, setIssueFilter] = useState<'all' | QuestionIssueType>('all');
  const [query, setQuery] = useState('');
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [applyingOptionReportId, setApplyingOptionReportId] = useState<string | null>(null);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [refreshingVerification, setRefreshingVerification] = useState(false);

  const isAdminEmail =
    authUser?.email?.trim().toLowerCase() === ADMIN_EMAIL;

  const counts = useMemo(() => {
    const pending = reports.filter((r) => r.status === 'pending').length;
    const reviewed = reports.filter((r) => r.status === 'reviewed').length;
    const resolved = reports.filter((r) => r.status === 'resolved').length;
    const dismissed = reports.filter((r) => r.status === 'dismissed').length;
    return {
      total: reports.length,
      pending,
      reviewed,
      resolved,
      dismissed,
    };
  }, [reports]);

  const filteredReports = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return reports.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (issueFilter !== 'all' && r.issueType !== issueFilter) return false;
      if (!qLower) return true;
      return (
        r.questionPrompt.toLowerCase().includes(qLower) ||
        r.suggestion.toLowerCase().includes(qLower) ||
        r.chapterTitle.toLowerCase().includes(qLower) ||
        r.questionId.toLowerCase().includes(qLower) ||
        r.reporterName.toLowerCase().includes(qLower) ||
        r.reporterEmail.toLowerCase().includes(qLower) ||
        r.adminNote.toLowerCase().includes(qLower)
      );
    });
  }, [reports, statusFilter, issueFilter, query]);

  if (!authUser || !isAdminEmail) {
    return (
      <div className="p-12 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-2">
        <ShieldCheck className="w-8 h-8 text-zinc-400 mx-auto" />
        <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
          Admin Access Only
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
          Student question reports and correction suggestions are private and only visible to the administrator ({ADMIN_EMAIL}).
        </p>
      </div>
    );
  }

  const handleSendVerification = async () => {
    if (!authUser || sendingVerification) return;
    setSendingVerification(true);
    try {
      await sendEmailVerification(authUser);
      onNotify(`Verification link sent to ${authUser.email}. Check your inbox and tap "I've Verified".`);
    } catch {
      onNotify('Could not send verification email right now. Please try again shortly.');
    } finally {
      setSendingVerification(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (refreshingVerification) return;
    setRefreshingVerification(true);
    try {
      await onRefreshAuthUser();
    } finally {
      setRefreshingVerification(false);
    }
  };

  const handleSaveNote = async (report: QuestionReport) => {
    const val = draftNotes[report.id] ?? report.adminNote;
    setSavingNoteId(report.id);
    try {
      await onUpdateAdminNote(report.id, val);
      onNotify('Admin note saved.');
    } finally {
      setSavingNoteId(null);
    }
  };

  const handleQuickApply = async (report: QuestionReport) => {
    if (applyingOptionReportId) return;
    setApplyingOptionReportId(report.id);
    try {
      await onQuickApplySuggestedOption(report);
    } finally {
      setApplyingOptionReportId(null);
    }
  };

  return (
    <div className="space-y-8" data-override-version={overrideVersion}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Private Admin Inbox · Visible only to {ADMIN_EMAIL}</span>
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Student Question Reports &amp; Live Corrections
          </h1>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Click &ldquo;Edit &amp; Fix Question Live&rdquo; on any report to update the question statement, options, answer key, or NCERT explanation immediately for all students.
          </p>
        </div>
      </div>

      {/* Unverified Admin Email Notice (if signed in via unverified Email/Password) */}
      {!authUser.emailVerified && (
        <div className="p-5 rounded-xl border border-amber-500/40 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <MailCheck className="w-4 h-4 shrink-0" />
              <span>Verify your admin email to unlock live Firestore reports</span>
            </h2>
            <p className="text-xs text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
              For security against email spoofing, Firestore rules require <code className="font-mono">email_verified == true</code> on {ADMIN_EMAIL}. Sign in with Google or verify your email below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSendVerification}
              disabled={sendingVerification}
              className="px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer disabled:opacity-50"
            >
              {sendingVerification ? 'Sending...' : 'Send Verification Link'}
            </button>
            <button
              type="button"
              onClick={handleRefreshVerification}
              disabled={refreshingVerification}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-amber-600/40 text-amber-900 dark:text-amber-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshingVerification ? 'animate-spin' : ''}`} />
              <span>I&apos;ve Verified</span>
            </button>
          </div>
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Total Reports</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
            {counts.total}
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Pending Review</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-400">
            {counts.pending}
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Reviewed</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-sky-600 dark:text-sky-400">
            {counts.reviewed}
          </p>
        </div>
        <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Resolved / Fixed</p>
          <p className="mt-1.5 text-2xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            {counts.resolved}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-zinc-100 dark:bg-[#181A24] border-2 border-zinc-200/80 dark:border-zinc-800">
          {(
            [
              ['all', `All (${counts.total})`],
              ['pending', `Pending (${counts.pending})`],
              ['reviewed', `Reviewed (${counts.reviewed})`],
              ['resolved', `Resolved (${counts.resolved})`],
              ['dismissed', `Dismissed (${counts.dismissed})`],
            ] as const
          ).map(([st, label]) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === st
                  ? 'bg-emerald-500 border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border-2 border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={issueFilter}
            onChange={(e) =>
              setIssueFilter(e.target.value as 'all' | QuestionIssueType)
            }
            className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 focus:outline-none"
          >
            <option value="all">All Issue Types</option>
            {(Object.keys(QUESTION_ISSUE_LABELS) as QuestionIssueType[]).map(
              (k) => (
                <option key={k} value={k}>
                  {QUESTION_ISSUE_LABELS[k]}
                </option>
              )
            )}
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search question, student, or suggestion..."
              className="w-56 sm:w-64 pl-8 pr-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
            />
          </div>
        </div>
      </div>

      {/* Report List */}
      {reports.length === 0 ? (
        <div className="p-12 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-2.5">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
            No student question reports yet
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            Whenever any student reports a misprinted question or suggests an answer key correction, it will appear here in real time.
          </p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center text-sm font-bold text-zinc-500 dark:text-zinc-400">
          No reports match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredReports.map((report) => {
              const liveQuestion = QUESTION_BY_ID[report.questionId];
              const liveChapter = CHAPTER_BY_ID[report.chapterId];
              const isOverridden = hasQuestionOverride(report.questionId);
              const suggestedOptionLabel =
                report.suggestedOptionIndex >= 0
                  ? liveQuestion
                    ? liveQuestion.section === 'liners'
                      ? liveQuestion.options[report.suggestedOptionIndex] ??
                        `Option ${report.suggestedOptionIndex + 1}`
                      : `(${
                          OPTION_LETTERS[report.suggestedOptionIndex] ??
                          report.suggestedOptionIndex + 1
                        }) ${
                          liveQuestion.options[report.suggestedOptionIndex] ?? ''
                        }`
                    : `Option (${
                        OPTION_LETTERS[report.suggestedOptionIndex] ??
                        report.suggestedOptionIndex + 1
                      })`
                  : null;

              const noteDraft = draftNotes[report.id] ?? report.adminNote;
              const noteChanged = noteDraft !== report.adminNote;
              const canQuickApplyOption =
                Boolean(liveQuestion) &&
                report.suggestedOptionIndex >= 0 &&
                report.suggestedOptionIndex < (liveQuestion?.options.length ?? 0) &&
                liveQuestion?.correctIndex !== report.suggestedOptionIndex;

              return (
                <motion.div
                  key={report.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="p-6 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] space-y-4"
                >
                  {/* Top Bar: Chapter, Question ID, Reporter Info, Actions */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {report.chapterTitle}
                        </span>
                        <span className="text-zinc-400">·</span>
                        <span className="text-zinc-600 dark:text-zinc-300">
                          {SECTION_SHORT_LABELS[report.section]} Q.{report.questionNumber}
                        </span>
                        <span className="text-zinc-400">·</span>
                        <span className="text-zinc-400">{report.questionId}</span>
                        {isOverridden && (
                          <>
                            <span className="text-zinc-400">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                              <CheckCircle2 className="w-3 h-3" />
                              Live Fix Active
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-medium">
                          <AlertTriangle className="w-3 h-3" />
                          {QUESTION_ISSUE_LABELS[report.issueType]}
                        </span>
                        <span>·</span>
                        <span>
                          Reported by{' '}
                          <strong className="text-zinc-800 dark:text-zinc-200">
                            {report.reporterName}
                          </strong>
                          {report.reporterEmail ? ` (${report.reporterEmail})` : ''}
                        </span>
                        <span>·</span>
                        <span className="font-mono">
                          {formatShortDate(report.reportedAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {liveQuestion && (
                        <button
                          type="button"
                          onClick={() => onEditQuestion(liveQuestion, report)}
                          className="px-3.5 py-2 text-xs font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit &amp; Fix Question Live</span>
                        </button>
                      )}

                      {liveChapter && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuestionInPractice(
                              report.chapterId,
                              report.section,
                              report.questionId
                            )
                          }
                          className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Open Question</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onDeleteReport(report.id)}
                        title="Delete report"
                        className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-500/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Printed / Live Question & Current Key */}
                  <div className="p-4 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18181C] space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {isOverridden
                          ? 'Live Patched Question (Active for All Students)'
                          : 'Currently Printed Question'}
                      </p>
                      {liveQuestion?.ncertRef && (
                        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                          {liveQuestion.ncertRef}
                        </span>
                      )}
                    </div>
                    <div className="text-zinc-900 dark:text-zinc-100 leading-relaxed whitespace-pre-line">
                      <TextbookText
                        text={
                          liveQuestion
                            ? liveQuestion.section === 'ar' &&
                              liveQuestion.assertion &&
                              liveQuestion.reason
                              ? `Assertion (A): ${liveQuestion.assertion}\nReason (R): ${liveQuestion.reason}`
                              : liveQuestion.prompt
                            : report.questionPrompt
                        }
                      />
                    </div>
                    {liveQuestion && liveQuestion.options.length > 0 && (
                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                        {liveQuestion.options.map((opt, idx) => {
                          const isCurrentKey = idx === liveQuestion.correctIndex;
                          const isStudentSuggested =
                            idx === report.suggestedOptionIndex;
                          return (
                            <div
                              key={idx}
                              className={`px-2.5 py-1.5 rounded-md border ${
                                isCurrentKey
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-medium'
                                  : isStudentSuggested
                                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-900 dark:text-amber-200 font-medium'
                                  : 'border-zinc-200/70 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                              }`}
                            >
                              {liveQuestion.section === 'liners' ? (
                                <TextbookText text={opt} inline />
                              ) : (
                                <>
                                  ({OPTION_LETTERS[idx] ?? idx + 1}){' '}
                                  <TextbookText text={opt} inline />
                                </>
                              )}
                              {isCurrentKey && (
                                <span className="ml-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                  [Active Key]
                                </span>
                              )}
                              {isStudentSuggested && (
                                <span className="ml-1.5 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                                  [Student Suggested]
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
                      <strong className="text-zinc-800 dark:text-zinc-200">
                        Active Answer Key:
                      </strong>{' '}
                      {liveQuestion
                        ? liveQuestion.section === 'liners'
                          ? liveQuestion.options[liveQuestion.correctIndex]
                          : `(${OPTION_LETTERS[liveQuestion.correctIndex] ?? liveQuestion.correctIndex + 1}) ${
                              liveQuestion.options[liveQuestion.correctIndex] ?? ''
                            }`
                        : report.currentAnswerText}
                    </p>
                  </div>

                  {/* Student's Suggestion Box */}
                  <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                        Student&apos;s Suggested Correction
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {suggestedOptionLabel && (
                          <span className="text-xs font-mono font-medium text-emerald-700 dark:text-emerald-300">
                            Suggested Answer Option: {suggestedOptionLabel}
                          </span>
                        )}
                        {canQuickApplyOption && (
                          <button
                            type="button"
                            onClick={() => handleQuickApply(report)}
                            disabled={applyingOptionReportId === report.id}
                            className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                          >
                            {applyingOptionReportId === report.id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Sparkles className="w-3 h-3" />
                            )}
                            <span>1-Click Apply Option &amp; Resolve</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-900 dark:text-zinc-100 leading-relaxed whitespace-pre-line">
                      {report.suggestion}
                    </p>
                  </div>

                  {/* Admin Note & Status Controls */}
                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={noteDraft}
                        onChange={(e) =>
                          setDraftNotes((prev) => ({
                            ...prev,
                            [report.id]: e.target.value,
                          }))
                        }
                        placeholder="Add private admin note (e.g., Fixed in Ch.1 MCQ #14 or Verified with NCERT p.22)..."
                        className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                      />
                      {noteChanged && (
                        <button
                          type="button"
                          onClick={() => handleSaveNote(report)}
                          disabled={savingNoteId === report.id}
                          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {savingNoteId === report.id ? 'Saving...' : 'Save Note'}
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Report Status:
                      </span>
                      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                        {(
                          [
                            ['pending', 'Pending', Clock],
                            ['reviewed', 'Reviewed', Eye],
                            ['resolved', 'Resolved', CheckCircle2],
                            ['dismissed', 'Dismissed', XCircle],
                          ] as const
                        ).map(([st, label, Icon]) => {
                          const active = report.status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => onUpdateStatus(report.id, st)}
                              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer ${
                                active
                                  ? st === 'resolved'
                                    ? 'bg-emerald-600 text-white'
                                    : st === 'reviewed'
                                    ? 'bg-sky-600 text-white'
                                    : st === 'dismissed'
                                    ? 'bg-zinc-700 text-white'
                                    : 'bg-amber-600 text-white'
                                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                              }`}
                            >
                              <Icon className="w-3 h-3" />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
