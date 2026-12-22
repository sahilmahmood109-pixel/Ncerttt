import React, { Suspense, lazy, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import type { User } from 'firebase/auth';
import {
  CloudOff,
  Download,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Target,
  Upload,
  X,
} from 'lucide-react';
import {
  CATALOG_TOTAL_CHAPTERS,
  CATALOG_TOTAL_PYQ_COUNT,
  CATALOG_TOTAL_QUESTIONS,
} from './data/catalogMeta';
import {
  getLoadedQuestionBank,
  loadQuestionBank,
} from './data/questionBankLoader';
import {
  auth,
  isFirestoreWriteQuotaExhausted,
  isTransientNetworkError,
} from './firebase';
import {
  AiMistakeNote,
  CustomQuestionRecord,
  FlashcardStatus,
  MistakeEntry,
  MistakeStatus,
  Question,
  QuestionOverride,
  QuestionReport,
  QuestionWhiteboard,
  SectionType,
  StudySession,
  SubjectId,
  UserProgressState,
} from './types/ncert';
import {
  RecordAiUsageLogInput,
  SaveCustomQuestionInput,
  SaveQuestionOverrideInput,
  SubmitQuestionReportInput,
  deleteAiMistakeNoteInCloud,
  deleteCustomQuestionInCloud,
  deleteMistakeInCloud,
  deleteQuestionOverrideInCloud,
  ensureProfileReady,
  flushPendingCloudBuffers,
  hasPendingCloudBuffers,
  incrementDailyActivityInCloud,
  mergeProgressToCloud,
  queueDailyActivityDelta,
  queueUserCheckpoint,
  recordAiUsageLogInCloud,
  resetCloudProgress,
  saveAiMistakeNoteInCloud,
  saveCustomQuestionInCloud,
  saveQuestionOverrideInCloud,
  saveSessionInCloud,
  submitQuestionReportInCloud,
  subscribeToCustomQuestions,
  subscribeToQuestionOverrides,
  syncBookmarkInCloud,
  updateAiMistakeNoteTimestampsInCloud,
  updateBlitzStatsInCloud,
  updateDailyGoalInCloud,
  updateQuestionReportByAdmin,
  updateUserCheckpoint,
  upsertAiAnalyzedMistakesInCloud,
  upsertAttemptInCloud,
  upsertFlashcardStatusInCloud,
  upsertMistakeInCloud,
  upsertNoteInCloud,
  upsertWhiteboardInCloud,
} from './utils/cloudSync';
import { hasWhiteboardContent } from './utils/whiteboardPages';
import {
  DEFAULT_DAILY_GOAL,
  EMPTY_PROGRESS,
  clearLegacyRevisionState,
  clearResumeCursors,
  clearUserBackup,
  getMistakeFingerprint,
  getTodayKey,
  loadResumeCursors,
  makeResumeCursorKey,
  removeResumeCursor,
  sanitizeWhiteboards,
  saveProgress,
  saveUserBackup,
} from './utils/storage';
import {
  clearDailyChallengeResults,
  saveTodayDailyChallengeResult,
} from './utils/dailyChallengeStorage';
import { clearSpeedAnalytics } from './utils/speedAnalytics';
import { clearStudyPathStore } from './utils/studyPathStorage';
import { DashboardView } from './components/DashboardView';
import type { CustomMockLaunchPayload } from './components/MockTestBuilderView';
import type { PracticeSessionConfig } from './components/PracticeSessionView';
import { ViewErrorBoundary } from './components/ViewErrorBoundary';
import { getNavGroups, mobileBottomTabs } from './config/navigation';
import { useAdminData } from './hooks/useAdminData';
import { useAuth } from './hooks/useAuth';
import { useProgressSync } from './hooks/useProgressSync';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import type { AppView } from './types/app';

const ChaptersView = lazy(() =>
  import('./components/ChaptersView').then((m) => ({ default: m.ChaptersView })),
);
const PracticeSessionView = lazy(() =>
  import('./components/PracticeSessionView').then((m) => ({ default: m.PracticeSessionView })),
);

const MockTestBuilderView = lazy(() =>
  import('./components/MockTestBuilderView').then((m) => ({ default: m.MockTestBuilderView })),
);
const MyTestsView = lazy(() =>
  import('./components/MyTestsView').then((m) => ({ default: m.MyTestsView })),
);
const MistakeNotebookView = lazy(() =>
  import('./components/MistakeNotebookView').then((m) => ({ default: m.MistakeNotebookView })),
);
const AiMistakeAnalysisView = lazy(() =>
  import('./components/AiMistakeAnalysisView').then((m) => ({ default: m.AiMistakeAnalysisView })),
);
const BookmarksView = lazy(() =>
  import('./components/BookmarksView').then((m) => ({ default: m.BookmarksView })),
);
const MyNotesView = lazy(() =>
  import('./components/MyNotesView').then((m) => ({ default: m.MyNotesView })),
);
const PyqView = lazy(() =>
  import('./components/PyqView').then((m) => ({ default: m.PyqView })),
);
const ShortNotesView = lazy(() =>
  import('./components/ShortNotesView').then((m) => ({ default: m.ShortNotesView })),
);
const LineWiseView = lazy(() =>
  import('./components/LineWiseView').then((m) => ({ default: m.LineWiseView })),
);
const OrganicLabView = lazy(() =>
  import('./components/OrganicLabView').then((m) => ({ default: m.OrganicLabView })),
);
const BioLabView = lazy(() =>
  import('./components/BioLabView').then((m) => ({ default: m.BioLabView })),
);
const BioVaultView = lazy(() =>
  import('./components/BioVaultView').then((m) => ({ default: m.BioVaultView })),
);
const InorganicVaultView = lazy(() =>
  import('./components/InorganicVaultView').then((m) => ({ default: m.InorganicVaultView })),
);
const StudyPathView = lazy(() =>
  import('./components/StudyPathView').then((m) => ({ default: m.StudyPathView })),
);
const RevisionHubView = lazy(() =>
  import('./components/RevisionHubView').then((m) => ({ default: m.RevisionHubView })),
);
const AnalysisView = lazy(() =>
  import('./components/AnalysisView').then((m) => ({ default: m.AnalysisView })),
);
const AdminReportsView = lazy(() =>
  import('./components/AdminReportsView').then((m) => ({ default: m.AdminReportsView })),
);
const AdminUsersView = lazy(() =>
  import('./components/AdminUsersView').then((m) => ({ default: m.AdminUsersView })),
);
const AdminApiUsageView = lazy(() =>
  import('./components/AdminApiUsageView').then((m) => ({ default: m.AdminApiUsageView })),
);
const AdminAddQuestionsView = lazy(() =>
  import('./components/AdminAddQuestionsView').then((m) => ({ default: m.AdminAddQuestionsView })),
);
const AdminQuestionEditorModal = lazy(() =>
  import('./components/AdminQuestionEditorModal').then((m) => ({
    default: m.AdminQuestionEditorModal,
  })),
);
const ReportQuestionModal = lazy(() =>
  import('./components/ReportQuestionModal').then((m) => ({
    default: m.ReportQuestionModal,
  })),
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({
    default: m.GlobalSearchModal,
  })),
);
const OnboardingGoalModal = lazy(() =>
  import('./components/OnboardingGoalModal').then((m) => ({
    default: m.OnboardingGoalModal,
  })),
);
const ShareProgressCardModal = lazy(() =>
  import('./components/ShareProgressCardModal').then((m) => ({
    default: m.ShareProgressCardModal,
  })),
);
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  VAULT_MENU_VIEW_IDS,
  VaultCenterButton,
  VaultRadialOverlay,
} from './components/VaultRadialMenu';
import { triggerHaptic } from './utils/haptics';
import {
  ConfettiBurst,
  MOTION_EASE,
  SyncCheckIcon,
  ViewLoadingSkeleton,
} from './components/MotionPrimitives';
import {
  NeetGoalProfile,
  loadNeetGoalProfile,
  saveNeetGoalProfile,
} from './utils/onboardingStorage';
import {
  clearAllBackLayersSync,
  useBackButtonLayer,
  useRootBackNavigation,
} from './utils/backNavigation';

const VIEW_PATHS: Record<AppView, string> = {
  dashboard: '/dashboard',
  chapters: '/chapters',
  'study-path': '/study-path',
  pyq: '/pyq',
  builder: '/builder',
  'my-tests': '/my-tests',
  linewise: '/linewise',
  'organic-lab': '/organic-lab',
  'bio-lab': '/bio-lab',
  'bio-vault': '/bio-vault',
  'inorganic-vault': '/inorganic-vault',
  notes: '/notes',
  revision: '/revision',
  mistakes: '/mistakes',
  'ai-notes': '/ai-notes',
  'my-notes': '/my-notes',
  bookmarks: '/bookmarks',
  analysis: '/analysis',
  'admin-add-questions': '/admin/add-questions',
  'admin-users': '/admin/users',
  'admin-reports': '/admin/reports',
  'admin-api': '/admin/api',
  practice: '/practice',
};

const PATH_TO_VIEW: Record<string, AppView> = Object.fromEntries(
  Object.entries(VIEW_PATHS).map(([view, routePath]) => [routePath, view as AppView])
) as Record<string, AppView>;

export default function App() {
  const { theme, handleToggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const legacyViewRedirect = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const viewParam = params.get('view');
    if (!viewParam) return null;
    const targetPath =
      viewParam !== 'practice' && viewParam in VIEW_PATHS
        ? VIEW_PATHS[viewParam as Exclude<AppView, 'practice'>]
        : '/dashboard';
    params.delete('view');
    const remainingSearch = params.toString();
    return `${targetPath}${remainingSearch ? `?${remainingSearch}` : ''}${location.hash}`;
  }, [location.search, location.hash]);

  const activeView = useMemo<AppView>(() => {
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_VIEW[normalizedPath] ?? 'dashboard';
  }, [location.pathname]);

  const [previousView, setPreviousView] = useState<Exclude<AppView, 'practice'>>(() =>
    activeView !== 'practice' ? activeView : 'dashboard'
  );
  useEffect(() => {
    if (activeView !== 'practice') {
      setPreviousView(activeView);
    }
  }, [activeView]);

  const [organicLabIntroNonce, setOrganicLabIntroNonce] = useState(1);
  const [bioLabIntroNonce, setBioLabIntroNonce] = useState(1);
  const [revisionTab, setRevisionTab] = useState<'flashcards' | 'blitz'>('flashcards');
  const [revisionInitialCardId, setRevisionInitialCardId] = useState<string | null>(null);
  const [shortNotesInitialQuery, setShortNotesInitialQuery] = useState<string>('');
  const [chaptersInitialSubject, setChaptersInitialSubject] = useState<'all' | SubjectId | undefined>(undefined);
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);
  const [sessionConfig, setSessionConfig] = useState<PracticeSessionConfig | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vaultMenuOpen, setVaultMenuOpen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [neetProfile, setNeetProfile] = useState<NeetGoalProfile>(() => loadNeetGoalProfile());
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showShareCardModal, setShowShareCardModal] = useState(false);
  const {
    toastMessage,
    setToastMessage,
    dailyGoalBanner,
    setDailyGoalBanner,
    triggerDailyGoalCelebrationIfFirst,
  } = useToast();
  const [reportingQuestion, setReportingQuestion] = useState<Question | null>(null);
  const [questionBankReady, setQuestionBankReady] = useState<boolean>(() =>
    Boolean(getLoadedQuestionBank())
  );
  const [customQuestions, setCustomQuestions] = useState<CustomQuestionRecord[]>(
    () => getLoadedQuestionBank()?.getActiveCustomQuestions() ?? []
  );
  const [overrideVersion, setOverrideVersion] = useState(0);
  const pendingCloudOverridesRef = useRef<Record<string, QuestionOverride> | null>(null);
  const pendingCloudCustomRef = useRef<CustomQuestionRecord[] | null>(null);
  const [editingQuestionTarget, setEditingQuestionTarget] = useState<{
    question: Question;
    report?: QuestionReport | null;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const noteTimersRef = useRef<Record<string, number>>({});
  const whiteboardTimersRef = useRef<Record<string, number>>({});
  const pendingNoteWritesRef = useRef<Record<string, { uid: string; note: string }>>({});
  const pendingWhiteboardWritesRef = useRef<
    Record<string, { uid: string; whiteboard: QuestionWhiteboard | null }>
  >({});
  const [resumeCursorVersion, setResumeCursorVersion] = useState(0);

  const syncBridgeRef = useRef<{
    handleSyncFailure: (err: unknown) => void;
    triggerSyncRetry: () => void;
    handleSignedOutReset: () => void;
    handleSignedInHydrate: (user: User) => void;
  } | null>(null);

  const handleBridgeSyncFailure = useCallback(
    (err: unknown) => syncBridgeRef.current?.handleSyncFailure(err),
    []
  );
  const handleBridgeSyncRetry = useCallback(
    () => syncBridgeRef.current?.triggerSyncRetry(),
    []
  );
  const handleBridgeSignedOut = useCallback(
    () => syncBridgeRef.current?.handleSignedOutReset(),
    []
  );
  const handleBridgeSignedInDetected = useCallback(
    (user: User) => syncBridgeRef.current?.handleSignedInHydrate(user),
    []
  );

  const {
    authUser,
    setAuthUser,
    authReady,
    authBusy,
    showAuthModal,
    setShowAuthModal,
    authModalMode,
    setAuthModalMode,
    authEmail,
    setAuthEmail,
    authPassword,
    setAuthPassword,
    authName,
    setAuthName,
    authFormError,
    setAuthFormError,
    authOfferNewTab,
    setAuthOfferNewTab,
    handleSignIn,
    handleEmailAuth,
    handlePasswordReset,
    handleSignOut,
    handleRefreshAuthUser,
  } = useAuth({
    setToastMessage,
    handleSyncFailure: handleBridgeSyncFailure,
    onSyncRetry: handleBridgeSyncRetry,
    onSignedOut: handleBridgeSignedOut,
    onSignedInDetected: handleBridgeSignedInDetected,
  });

  useEffect(() => {
    const onOpenAuthModal = () => setShowAuthModal(true);
    window.addEventListener('kyn:open-auth-modal', onOpenAuthModal);
    return () => window.removeEventListener('kyn:open-auth-modal', onOpenAuthModal);
  }, [setShowAuthModal]);

  const {
    progress,
    setProgress,
    progressRef,
    syncState,
    setSyncState,
    cloudSyncUnavailable,
    cloudBannerDismissed,
    setCloudBannerDismissed,
    inFlightWritesRef,
    autoRetryCountRef,
    syncRetryNonce,
    setSyncRetryNonce,
    flushDeferredCloudStateIfIdle,
    handleSyncFailure,
    runCloudWrite,
    handleSignedOutReset,
    handleSignedInHydrate,
  } = useProgressSync({
    authUser,
    authReady,
    setToastMessage,
  });

  syncBridgeRef.current = {
    handleSyncFailure,
    triggerSyncRetry: () => setSyncRetryNonce((n) => n + 1),
    handleSignedOutReset,
    handleSignedInHydrate,
  };

  const {
    isAdmin,
    adminReports,
    adminUsers,
    adminAiUsageLogs,
    pendingAdminReportCount,
    handleRefreshAdminUsers,
    handleRefreshAdminAiUsageLogs,
    handleDeleteAdminAiUsageLog,
    handleUpdateReportStatus,
    handleUpdateReportAdminNote,
    handleDeleteReport,
  } = useAdminData({
    authUser,
    activeView,
    syncRetryNonce,
    setAuthUser,
    onSyncRetry: () => setSyncRetryNonce((n) => n + 1),
    handleSyncFailure,
    handleRefreshAuthUser,
    setToastMessage,
  });

  const resumeScopeKey = authUser ? authUser.uid : 'guest';
  const resumeCursors = useMemo(
    () => loadResumeCursors(resumeScopeKey),
    // Re-read local cursors whenever scope, visit version, or checkpoint updates
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resumeScopeKey, resumeCursorVersion, progress.lastVisitedQuestionId]
  );

  // Global Ctrl+K / Cmd+K shortcut to open NCERT Search
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowGlobalSearch((open) => !open);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  const clearPendingEditorTimers = useCallback((opts?: { flush?: boolean }) => {
    const flush = opts?.flush ?? false;
    const noteEntries = Object.entries(pendingNoteWritesRef.current);
    const wbEntries = Object.entries(pendingWhiteboardWritesRef.current);

    for (const timer of Object.values(noteTimersRef.current)) {
      window.clearTimeout(timer);
    }
    noteTimersRef.current = {};
    pendingNoteWritesRef.current = {};

    for (const timer of Object.values(whiteboardTimersRef.current)) {
      window.clearTimeout(timer);
    }
    whiteboardTimersRef.current = {};
    pendingWhiteboardWritesRef.current = {};

    if (!flush) return;

    for (const [questionId, entry] of noteEntries) {
      const hasMistake = Boolean(progressRef.current.mistakes[questionId]);
      void upsertNoteInCloud(entry.uid, questionId, entry.note, hasMistake).catch(() => undefined);
    }
    for (const [questionId, entry] of wbEntries) {
      void upsertWhiteboardInCloud(entry.uid, questionId, entry.whiteboard).catch(() => undefined);
    }
  }, [progressRef]);

  const prevAuthUidRef = useRef<string | null>(null);
  useEffect(() => {
    const nextUid = authUser?.uid ?? null;
    if (prevAuthUidRef.current && prevAuthUidRef.current !== nextUid) {
      clearPendingEditorTimers({ flush: true });
    }
    prevAuthUidRef.current = nextUid;
  }, [authUser, clearPendingEditorTimers]);

  // Flush pending debounced note/whiteboard writes & cloud buffers on page hide/unmount
  useEffect(() => {
    const onVisibilityOrHide = () => {
      if (document.visibilityState === 'hidden') {
        clearPendingEditorTimers({ flush: true });
        void flushPendingCloudBuffers();
      }
    };
    const onPageHide = () => {
      clearPendingEditorTimers({ flush: true });
      void flushPendingCloudBuffers();
    };
    document.addEventListener('visibilitychange', onVisibilityOrHide);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityOrHide);
      window.removeEventListener('pagehide', onPageHide);
      clearPendingEditorTimers({ flush: true });
      void flushPendingCloudBuffers();
    };
  }, [clearPendingEditorTimers]);

  // Preload full 16,000+ question bank smoothly after Dashboard first paint so reloads stay instant
  useEffect(() => {
    let cancelled = false;
    const triggerLoad = () => {
      void loadQuestionBank().then((bank) => {
        if (cancelled) return;
        setCustomQuestions(bank.getActiveCustomQuestions());
        setQuestionBankReady(true);
      });
    };

    if (activeView !== 'dashboard') {
      triggerLoad();
      return () => {
        cancelled = true;
      };
    }

    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (navConn?.saveData || navConn?.effectiveType === 'slow-2g' || navConn?.effectiveType === '2g') {
      return () => {
        cancelled = true;
      };
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(triggerLoad, { timeout: 4000 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }
    const timer = window.setTimeout(triggerLoad, 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activeView]);

  // Reconciles local & cloud student attempts/mistakes when a live override changes a question's answer key
  const reconcileAttemptsWithOverrides = useCallback(
    (overridesMap: Record<string, QuestionOverride>) => {
      const bank = getLoadedQuestionBank();
      if (!bank) return;
      const prev = progressRef.current;
      let changed = false;
      const nextAttempts = { ...prev.attempts };
      const nextMistakes = { ...prev.mistakes };
      const updatedAttemptIds: string[] = [];
      const removedMistakeIds: string[] = [];

      for (const qId of Object.keys(overridesMap)) {
        const liveQ = bank.QUESTION_BY_ID[qId];
        const existingAttempt = nextAttempts[qId];
        if (!liveQ || !existingAttempt) continue;

        const nowCorrect = existingAttempt.selectedIndex === liveQ.correctIndex;
        if (existingAttempt.isCorrect !== nowCorrect) {
          changed = true;
          nextAttempts[qId] = {
            ...existingAttempt,
            isCorrect: nowCorrect,
            wrongCount: nowCorrect
              ? Math.max(0, existingAttempt.wrongCount - 1)
              : existingAttempt.wrongCount + 1,
          };
          updatedAttemptIds.push(qId);

          // If the student's previous choice matches the newly fixed answer key and was auto-logged as a mistake, clear it
          if (nowCorrect && nextMistakes[qId]?.source === 'auto') {
            delete nextMistakes[qId];
            removedMistakeIds.push(qId);
          }
        }
      }

      if (changed) {
        const nextProgress: UserProgressState = {
          ...prev,
          attempts: nextAttempts,
          mistakes: nextMistakes,
        };
        progressRef.current = nextProgress;
        setProgress(nextProgress);

        if (authUser) {
          const uid = authUser.uid;
          void ensureProfileReady(authUser)
            .then(async () => {
              await Promise.all([
                ...updatedAttemptIds.map((id) =>
                  upsertAttemptInCloud(uid, nextAttempts[id])
                ),
                ...removedMistakeIds.map((id) => deleteMistakeInCloud(uid, id)),
              ]);
            })
            .catch(() => undefined);
        }
      }
    },
    [authUser]
  );

  // Flush any Firestore overrides or custom questions received before the question bank finished loading
  useEffect(() => {
    if (!questionBankReady) return;
    const bank = getLoadedQuestionBank();
    if (!bank) return;
    let applied = false;

    if (pendingCloudOverridesRef.current) {
      const pendingOverrides = pendingCloudOverridesRef.current;
      pendingCloudOverridesRef.current = null;
      bank.applyQuestionOverrides(pendingOverrides);
      reconcileAttemptsWithOverrides(pendingOverrides);
      applied = true;
    }

    if (pendingCloudCustomRef.current) {
      const pendingCustom = pendingCloudCustomRef.current;
      pendingCloudCustomRef.current = null;
      bank.applyCustomQuestions(pendingCustom);
      setCustomQuestions(pendingCustom);
      applied = true;
    }

    if (applied) {
      setOverrideVersion((v) => v + 1);
    }
  }, [questionBankReady, reconcileAttemptsWithOverrides]);

  // Real-time Question Overrides listener (syncs admin's live question corrections to ALL devices, including guest & signed-in students)
  useEffect(() => {
    const unsubOverrides = subscribeToQuestionOverrides(
      (overridesMap) => {
        const bank = getLoadedQuestionBank();
        if (!bank) {
          // Defer applying until the lazy question bank finishes loading so Dashboard paint stays instant
          if (Object.keys(overridesMap).length > 0) {
            pendingCloudOverridesRef.current = overridesMap;
          }
          return;
        }
        pendingCloudOverridesRef.current = null;
        bank.applyQuestionOverrides(overridesMap);
        reconcileAttemptsWithOverrides(overridesMap);
        setOverrideVersion((v) => v + 1);
      },
      (err) => {
        // Non-fatal on transient offline state; localStorage cache keeps overrides active
        if (!isTransientNetworkError(err)) {
          handleSyncFailure(err);
        }
      }
    );
    return () => {
      unsubOverrides();
    };
  }, [syncRetryNonce, reconcileAttemptsWithOverrides, handleSyncFailure]);

  // Real-time Custom Questions listener (syncs admin-typed new questions live to ALL students)
  useEffect(() => {
    const unsubCustom = subscribeToCustomQuestions(
      (records) => {
        setCustomQuestions(records);
        const bank = getLoadedQuestionBank();
        if (!bank) {
          if (records.length > 0) {
            pendingCloudCustomRef.current = records;
          }
          return;
        }
        pendingCloudCustomRef.current = null;
        bank.applyCustomQuestions(records);
        setOverrideVersion((v) => v + 1);
      },
      (err) => {
        if (!isTransientNetworkError(err)) {
          handleSyncFailure(err);
        }
      }
    );
    return () => {
      unsubCustom();
    };
  }, [syncRetryNonce, handleSyncFailure]);

  const activeMistakeCount = useMemo(
    () =>
      Object.values(progress.mistakes).filter((m) => m.status !== 'mastered').length,
    [progress.mistakes]
  );

  const notedQuestionCount = useMemo(() => {
    const qMap = getLoadedQuestionBank()?.QUESTION_BY_ID;
    const ids = new Set<string>();
    for (const [id, text] of Object.entries(progress.notes)) {
      if (typeof text === 'string' && text.trim().length > 0 && (!qMap || qMap[id])) {
        ids.add(id);
      }
    }
    for (const [id, entry] of Object.entries(progress.mistakes)) {
      if (
        entry &&
        typeof entry.note === 'string' &&
        entry.note.trim().length > 0 &&
        (!qMap || qMap[id])
      ) {
        ids.add(id);
      }
    }
    if (progress.whiteboards) {
      for (const [id, wb] of Object.entries(progress.whiteboards)) {
        if (hasWhiteboardContent(wb) && (!qMap || qMap[id])) {
          ids.add(id);
        }
      }
    }
    return ids.size;
  }, [progress.notes, progress.mistakes, progress.whiteboards, questionBankReady]);

  const unanalyzedMistakeCount = useMemo(() => {
    const qMap = getLoadedQuestionBank()?.QUESTION_BY_ID;
    const analyzed = progress.aiAnalyzedMistakes ?? {};
    let count = 0;
    for (const entry of Object.values(progress.mistakes)) {
      if (entry.status === 'mastered') continue;
      if (qMap && !qMap[entry.questionId]) continue;
      const fp = getMistakeFingerprint(entry, progress.attempts[entry.questionId]);
      if (analyzed[entry.questionId] !== fp) {
        count += 1;
      }
    }
    return count;
  }, [progress.mistakes, progress.attempts, progress.aiAnalyzedMistakes, questionBankReady]);

  const totalAttempted = useMemo(
    () => Object.keys(progress.attempts).length,
    [progress.attempts]
  );

  const navigateTo = useCallback(
    (view: Exclude<AppView, 'practice'>) => {
      if (view === 'organic-lab') {
        setOrganicLabIntroNonce((n) => n + 1);
      } else if (view === 'bio-lab') {
        setBioLabIntroNonce((n) => n + 1);
      }
      setPreviousView(view);
      setMobileMenuOpen(false);
      setVaultMenuOpen(false);
      if (activeView !== view) {
        triggerHaptic(10);
        const hadGuard = clearAllBackLayersSync();
        startTransition(() => {
          navigate(VIEW_PATHS[view], hadGuard ? { replace: true } : undefined);
        });
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeView, navigate]
  );

  const handleExitPractice = useCallback(() => {
    const hasGuard = clearAllBackLayersSync();
    const locState = location.state as { __kynEnteredPracticeFromApp?: boolean } | null;
    if (locState?.__kynEnteredPracticeFromApp) {
      navigate(hasGuard ? -2 : -1);
    } else {
      navigate(VIEW_PATHS[previousView], { replace: true });
    }
  }, [location.state, navigate, previousView]);

  const handleRootNavigateDashboardReplace = useCallback(() => {
    setMobileMenuOpen(false);
    setVaultMenuOpen(false);
    navigate('/dashboard', { replace: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [navigate]);

  useRootBackNavigation({
    isReady: location.pathname !== '/' && !legacyViewRedirect,
    activeView,
    onNavigateDashboardReplace: handleRootNavigateDashboardReplace,
    onExitPrompt: (msg) => setToastMessage(msg),
  });

  useBackButtonLayer(mobileMenuOpen, () => setMobileMenuOpen(false));
  useBackButtonLayer(vaultMenuOpen, () => setVaultMenuOpen(false));
  useBackButtonLayer(showGlobalSearch, () => setShowGlobalSearch(false));
  useBackButtonLayer(showOnboardingModal, () => {
    const next = { ...neetProfile, dismissed: true };
    setNeetProfile(next);
    saveNeetGoalProfile(next);
    setShowOnboardingModal(false);
  });
  useBackButtonLayer(showShareCardModal, () => setShowShareCardModal(false));
  useBackButtonLayer(showResetModal, () => setShowResetModal(false));
  useBackButtonLayer(Boolean(reportingQuestion), () => setReportingQuestion(null));
  useBackButtonLayer(Boolean(editingQuestionTarget), () => setEditingQuestionTarget(null));
  useBackButtonLayer(showAuthModal, () => {
    if (authBusy) return false;
    setShowAuthModal(false);
  });

  const handlePracticeBoundaryError = useCallback(() => {
    const latest = progressRef.current;
    if (!authUser) {
      saveProgress(latest);
    } else {
      saveUserBackup(authUser.uid, latest);
    }
    void flushPendingCloudBuffers();
  }, [authUser, progressRef]);

  const handleReportPracticeQuestion = useCallback((q: Question) => {
    setReportingQuestion(q);
  }, []);

  const handleAdminEditPracticeQuestion = useCallback((q: Question) => {
    setEditingQuestionTarget({ question: q });
  }, []);

  const handleSwitchPracticeMode = useCallback((newMode: 'study' | 'test') => {
    setSessionConfig((prev) =>
      prev
        ? {
            ...prev,
            id: `${prev.source}-${newMode}-${Date.now()}`,
            mode: newMode,
            resumeFromLast: newMode === 'study',
            timeLimitSec: newMode === 'test' ? prev.timeLimitSec : undefined,
          }
        : prev
    );
  }, []);

  const startChapterPractice = useCallback(
    (
      chapterId: string,
      mode: 'study' | 'test',
      section: SectionType | 'all' = 'all',
      options?: {
        startFromBeginning?: boolean;
        resumeQuestionId?: string;
        exactQuestionJump?: boolean;
      }
    ) => {
      if (activeView !== 'practice') {
        setPreviousView(activeView);
      }
      if (options?.startFromBeginning) {
        removeResumeCursor(
          resumeScopeKey,
          makeResumeCursorKey('chapter', chapterId, section)
        );
        setResumeCursorVersion((v) => v + 1);
      }
      setSessionConfig({
        id: `ch-${chapterId}-${mode}-${section}-${Date.now()}`,
        source: 'chapter',
        chapterId,
        mode,
        initialSection: section,
        resumeFromLast: mode === 'study' && !options?.startFromBeginning,
        resumeQuestionId: options?.startFromBeginning
          ? undefined
          : options?.resumeQuestionId,
        exactQuestionJump: Boolean(options?.exactQuestionJump),
      });
      navigate('/practice', {
        replace: activeView === 'practice',
        state: { __kynEnteredPracticeFromApp: true },
      });
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeView, navigate, resumeScopeKey]
  );

  const handleVisitQuestion = useCallback(
    (chapterId: string, questionId: string) => {
      const prev = progressRef.current;
      if (
        prev.lastVisitedChapterId === chapterId &&
        prev.lastVisitedQuestionId === questionId
      ) {
        startTransition(() => {
          setResumeCursorVersion((v) => v + 1);
        });
        return;
      }

      const nextProgress: UserProgressState = {
        ...prev,
        lastVisitedChapterId: chapterId,
        lastVisitedQuestionId: questionId,
      };
      progressRef.current = nextProgress;
      startTransition(() => {
        setResumeCursorVersion((v) => v + 1);
        setProgress(nextProgress);
      });

      if (authUser) {
        queueUserCheckpoint(authUser, chapterId, questionId, {
          onSuccess: () => {
            if (inFlightWritesRef.current === 0 && !hasPendingCloudBuffers()) {
              setSyncState('synced');
            }
            flushDeferredCloudStateIfIdle();
          },
          onError: handleSyncFailure,
        });
      }
    },
    [authUser, handleSyncFailure, flushDeferredCloudStateIfIdle]
  );

  const startMistakeDrill = useCallback(
    (
      chapterId?: string,
      scope: 'active' | 'all' = 'active',
      customQuestions?: Question[]
    ) => {
      if (activeView !== 'practice') {
        setPreviousView(activeView);
      }
      if (customQuestions && customQuestions.length > 0) {
        setSessionConfig({
          id: `mistakes-filtered-${Date.now()}`,
          source: 'custom',
          customQuestions,
          customTitle: `Filtered Mistake Drill (${customQuestions.length} Qs)`,
          mode: 'study',
          initialSection: 'all',
        });
      } else {
        setSessionConfig({
          id: `mistakes-${chapterId ?? 'all'}-${scope}-${Date.now()}`,
          source: 'mistakes',
          chapterId,
          mode: 'study',
          initialSection: 'all',
          mistakeStatusScope: scope,
        });
      }
      navigate('/practice', {
        replace: activeView === 'practice',
        state: { __kynEnteredPracticeFromApp: true },
      });
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView, navigate]
  );

  const startBookmarkDrill = useCallback(
    (chapterId?: string, customQuestions?: Question[]) => {
      if (activeView !== 'practice') {
        setPreviousView(activeView);
      }
      if (customQuestions && customQuestions.length > 0) {
        setSessionConfig({
          id: `bookmarks-filtered-${Date.now()}`,
          source: 'custom',
          customQuestions,
          customTitle: `Filtered Bookmarks Drill (${customQuestions.length} Qs)`,
          mode: 'study',
          initialSection: 'all',
        });
      } else {
        setSessionConfig({
          id: `bookmarks-${chapterId ?? 'all'}-${Date.now()}`,
          source: 'bookmarks',
          chapterId,
          mode: 'study',
          initialSection: 'all',
        });
      }
      navigate('/practice', {
        replace: activeView === 'practice',
        state: { __kynEnteredPracticeFromApp: true },
      });
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView, navigate]
  );

  const startNotesDrill = useCallback(
    (customQuestions: Question[]) => {
      if (customQuestions.length === 0) return;
      if (activeView !== 'practice') {
        setPreviousView(activeView);
      }
      setSessionConfig({
        id: `my-notes-drill-${Date.now()}`,
        source: 'custom',
        customQuestions,
        customTitle: `My Notes & Whiteboards Drill (${customQuestions.length} Qs)`,
        mode: 'study',
        initialSection: 'all',
      });
      navigate('/practice', {
        replace: activeView === 'practice',
        state: { __kynEnteredPracticeFromApp: true },
      });
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView, navigate]
  );

  const startCustomMock = useCallback(
    (payload: CustomMockLaunchPayload) => {
      if (payload.questions.length === 0) return;
      if (activeView !== 'practice') {
        setPreviousView(activeView);
      }
      setSessionConfig({
        id: `custom-${payload.mode}-${Date.now()}`,
        source: 'custom',
        customQuestions: payload.questions,
        customTitle: payload.title,
        timeLimitSec: payload.mode === 'test' ? payload.timeLimitSec : undefined,
        mode: payload.mode,
        initialSection: 'all',
      });
      navigate('/practice', {
        replace: activeView === 'practice',
        state: { __kynEnteredPracticeFromApp: true },
      });
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView, navigate]
  );

  const startDueMistakesDrill = useCallback(
    async (questionIds: string[]) => {
      if (questionIds.length === 0) {
        startMistakeDrill();
        return;
      }
      const bank = await loadQuestionBank();
      setQuestionBankReady(true);
      const qs = questionIds
        .map((id) => bank.QUESTION_BY_ID[id])
        .filter((q): q is Question => Boolean(q));
      if (qs.length > 0) {
        startMistakeDrill(undefined, 'active', qs);
      } else {
        startMistakeDrill();
      }
    },
    [startMistakeDrill]
  );

  const startDailyChallenge = useCallback(async () => {
    const { getDailyTenTrapQuestions } = await import('./utils/dailyChallenge');
    const questions = getDailyTenTrapQuestions(getTodayKey());
    if (questions.length === 0) return;
    if (activeView !== 'practice') {
      setPreviousView(activeView);
    }
    setSessionConfig({
      id: `daily-10-traps-${getTodayKey()}-${Date.now()}`,
      source: 'custom',
      customQuestions: questions,
      customTitle: `Daily 10 NCERT Traps (${getTodayKey()})`,
      mode: 'study',
      initialSection: 'all',
    });
    navigate('/practice', {
      replace: activeView === 'practice',
      state: { __kynEnteredPracticeFromApp: true },
    });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, navigate]);

  const handleUpdateDailyGoal = useCallback(
    (goal: number) => {
      const safeGoal = Math.min(500, Math.max(5, Math.round(goal)));
      const prev = progressRef.current;
      if (prev.dailyGoal === safeGoal) return;

      const nextProgress: UserProgressState = {
        ...prev,
        dailyGoal: safeGoal,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      setToastMessage(`Daily goal set to ${safeGoal} questions.`);

      if (authUser) {
        void runCloudWrite((user) => updateDailyGoalInCloud(user, safeGoal));
      }
    },
    [authUser, runCloudWrite]
  );

  const handleUpdateFlashcardStatus = useCallback(
    (cardId: string, status: FlashcardStatus) => {
      const prev = progressRef.current;
      const nextStatuses: Record<string, FlashcardStatus> = {
        ...(prev.flashcardStatuses ?? {}),
        [cardId]: status,
      };
      const nextProgress: UserProgressState = {
        ...prev,
        flashcardStatuses: nextStatuses,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      clearLegacyRevisionState();

      if (authUser) {
        void runCloudWrite((user) =>
          upsertFlashcardStatusInCloud(user.uid, cardId, status)
        );
      }
    },
    [authUser, runCloudWrite]
  );

  const handleRecordBlitzFinish = useCallback(
    (score: number, maxStreak: number) => {
      const prev = progressRef.current;
      const nextHigh = Math.max(prev.blitzHighScore ?? 0, Math.round(score));
      const nextStreak = Math.max(prev.blitzBestStreak ?? 0, Math.max(0, Math.round(maxStreak)));
      const nextGames = (prev.blitzGamesPlayed ?? 0) + 1;

      const nextProgress: UserProgressState = {
        ...prev,
        blitzHighScore: nextHigh,
        blitzBestStreak: nextStreak,
        blitzGamesPlayed: nextGames,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      clearLegacyRevisionState();

      if (authUser) {
        void runCloudWrite((user) =>
          updateBlitzStatsInCloud(
            user,
            {
              blitzHighScore: nextHigh,
              blitzBestStreak: nextStreak,
              blitzGamesPlayed: nextGames,
            },
            'merge'
          )
        );
      }
    },
    [authUser, runCloudWrite]
  );

  const handleRecordAttempt = useCallback(
    (question: Question, selectedIndex: number) => {
      const isCorrect = selectedIndex === question.correctIndex;
      const nowIso = new Date().toISOString();
      const todayKey = getTodayKey();
      const prev = progressRef.current;

      const existingAttempt = prev.attempts[question.id];
      const nextAttempt = {
        questionId: question.id,
        chapterId: question.chapterId,
        section: question.section,
        selectedIndex,
        isCorrect,
        attemptsCount: (existingAttempt?.attemptsCount ?? 0) + 1,
        wrongCount: (existingAttempt?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
        lastAttemptedAt: nowIso,
      };

      const existingDay = prev.dailyActivity[todayKey] ?? {
        date: todayKey,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        scoreDelta: 0,
      };
      const nextDay = {
        ...existingDay,
        attempted: existingDay.attempted + 1,
        correct: existingDay.correct + (isCorrect ? 1 : 0),
        incorrect: existingDay.incorrect + (isCorrect ? 0 : 1),
        scoreDelta: existingDay.scoreDelta + (isCorrect ? 4 : -1),
      };

      const nextMistakes = { ...prev.mistakes };
      const existingMistake = nextMistakes[question.id];
      let updatedMistake: MistakeEntry | null = null;

      if (!isCorrect) {
        updatedMistake = {
          questionId: question.id,
          chapterId: question.chapterId,
          addedAt: existingMistake?.addedAt ?? nowIso,
          lastReviewedAt: nowIso,
          status: 'needs-review',
          note: existingMistake?.note ?? prev.notes[question.id] ?? '',
          source: existingMistake?.source ?? 'auto',
          wrongStreak: (existingMistake?.wrongStreak ?? 0) + 1,
          correctStreak: 0,
        };
        nextMistakes[question.id] = updatedMistake;
      } else if (existingMistake && existingMistake.status !== 'mastered') {
        const nextCorrectStreak = existingMistake.correctStreak + 1;
        const nextStatus: MistakeStatus =
          nextCorrectStreak >= 2 ? 'mastered' : 'practicing';
        updatedMistake = {
          ...existingMistake,
          lastReviewedAt: nowIso,
          status: nextStatus,
          correctStreak: nextCorrectStreak,
          wrongStreak: 0,
        };
        nextMistakes[question.id] = updatedMistake;
      }

      const nextProgress: UserProgressState = {
        ...prev,
        attempts: {
          ...prev.attempts,
          [question.id]: nextAttempt,
        },
        dailyActivity: {
          ...prev.dailyActivity,
          [todayKey]: nextDay,
        },
        mistakes: nextMistakes,
        lastVisitedChapterId: question.chapterId,
        lastVisitedQuestionId: question.id,
      };
      progressRef.current = nextProgress;
      startTransition(() => {
        setProgress(nextProgress);
      });

      const activeDailyGoal = prev.dailyGoal ?? DEFAULT_DAILY_GOAL;
      triggerDailyGoalCelebrationIfFirst(
        todayKey,
        existingDay.attempted,
        nextDay.attempted,
        activeDailyGoal
      );

      if (authUser) {
        const mistakeToSync = updatedMistake;

        // Coalesce hot shared-document writes (dailyActivity & user checkpoint) to prevent transaction contention during speed drills
        queueDailyActivityDelta(
          authUser,
          todayKey,
          {
            attempted: 1,
            correct: isCorrect ? 1 : 0,
            incorrect: isCorrect ? 0 : 1,
            scoreDelta: isCorrect ? 4 : -1,
          },
          {
            onSuccess: () => {
              if (inFlightWritesRef.current === 0 && !hasPendingCloudBuffers()) {
                setSyncState('synced');
              }
              flushDeferredCloudStateIfIdle();
            },
            onError: handleSyncFailure,
          }
        );

        queueUserCheckpoint(authUser, question.chapterId, question.id, {
          onSuccess: () => {
            if (inFlightWritesRef.current === 0 && !hasPendingCloudBuffers()) {
              setSyncState('synced');
            }
            flushDeferredCloudStateIfIdle();
          },
          onError: handleSyncFailure,
        });

        void runCloudWrite(async (user) => {
          const writes: Promise<void>[] = [
            upsertAttemptInCloud(user.uid, nextAttempt),
          ];
          if (mistakeToSync) {
            writes.push(upsertMistakeInCloud(user.uid, mistakeToSync));
          }
          await Promise.all(writes);
        });
      }
    },
    [
      authUser,
      runCloudWrite,
      handleSyncFailure,
      flushDeferredCloudStateIfIdle,
      triggerDailyGoalCelebrationIfFirst,
    ]
  );

  const handleRecordBatchAttempts = useCallback(
    (entries: { question: Question; selectedIndex: number }[]) => {
      if (entries.length === 0) return;
      const nowIso = new Date().toISOString();
      const todayKey = getTodayKey();
      const prev = progressRef.current;

      const nextAttempts = { ...prev.attempts };
      const nextMistakes = { ...prev.mistakes };
      const attemptsToSync = new Map<string, (typeof nextAttempts)[string]>();
      const mistakesToSync = new Map<string, MistakeEntry>();

      let deltaAttempted = 0;
      let deltaCorrect = 0;
      let deltaIncorrect = 0;
      let deltaScore = 0;
      let lastQuestion: Question = entries[entries.length - 1].question;

      for (const { question, selectedIndex } of entries) {
        const isCorrect = selectedIndex === question.correctIndex;
        const existingAttempt = nextAttempts[question.id];
        const nextAttempt = {
          questionId: question.id,
          chapterId: question.chapterId,
          section: question.section,
          selectedIndex,
          isCorrect,
          attemptsCount: (existingAttempt?.attemptsCount ?? 0) + 1,
          wrongCount: (existingAttempt?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
          lastAttemptedAt: nowIso,
        };
        nextAttempts[question.id] = nextAttempt;
        attemptsToSync.set(question.id, nextAttempt);

        deltaAttempted += 1;
        if (isCorrect) {
          deltaCorrect += 1;
          deltaScore += 4;
        } else {
          deltaIncorrect += 1;
          deltaScore -= 1;
        }

        const existingMistake = nextMistakes[question.id];
        if (!isCorrect) {
          const updatedMistake: MistakeEntry = {
            questionId: question.id,
            chapterId: question.chapterId,
            addedAt: existingMistake?.addedAt ?? nowIso,
            lastReviewedAt: nowIso,
            status: 'needs-review',
            note: existingMistake?.note ?? prev.notes[question.id] ?? '',
            source: existingMistake?.source ?? 'auto',
            wrongStreak: (existingMistake?.wrongStreak ?? 0) + 1,
            correctStreak: 0,
          };
          nextMistakes[question.id] = updatedMistake;
          mistakesToSync.set(question.id, updatedMistake);
        } else if (existingMistake && existingMistake.status !== 'mastered') {
          const nextCorrectStreak = existingMistake.correctStreak + 1;
          const nextStatus: MistakeStatus =
            nextCorrectStreak >= 2 ? 'mastered' : 'practicing';
          const updatedMistake: MistakeEntry = {
            ...existingMistake,
            lastReviewedAt: nowIso,
            status: nextStatus,
            correctStreak: nextCorrectStreak,
            wrongStreak: 0,
          };
          nextMistakes[question.id] = updatedMistake;
          mistakesToSync.set(question.id, updatedMistake);
        }

        lastQuestion = question;
      }

      const existingDay = prev.dailyActivity[todayKey] ?? {
        date: todayKey,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        scoreDelta: 0,
      };
      const nextDay = {
        ...existingDay,
        attempted: existingDay.attempted + deltaAttempted,
        correct: existingDay.correct + deltaCorrect,
        incorrect: existingDay.incorrect + deltaIncorrect,
        scoreDelta: existingDay.scoreDelta + deltaScore,
      };

      const nextProgress: UserProgressState = {
        ...prev,
        attempts: nextAttempts,
        dailyActivity: {
          ...prev.dailyActivity,
          [todayKey]: nextDay,
        },
        mistakes: nextMistakes,
        lastVisitedChapterId: lastQuestion.chapterId,
        lastVisitedQuestionId: lastQuestion.id,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      const activeDailyGoal = prev.dailyGoal ?? DEFAULT_DAILY_GOAL;
      triggerDailyGoalCelebrationIfFirst(
        todayKey,
        existingDay.attempted,
        nextDay.attempted,
        activeDailyGoal
      );

      if (authUser) {
        const attemptsList = Array.from(attemptsToSync.values());
        const mistakesList = Array.from(mistakesToSync.values());
        const checkpointChapter = lastQuestion.chapterId;
        const checkpointQuestion = lastQuestion.id;

        void runCloudWrite(async (user) => {
          await Promise.all([
            incrementDailyActivityInCloud(user.uid, todayKey, {
              attempted: deltaAttempted,
              correct: deltaCorrect,
              incorrect: deltaIncorrect,
              scoreDelta: deltaScore,
            }),
            updateUserCheckpoint(user, checkpointChapter, checkpointQuestion),
          ]);

          const taskFactories: (() => Promise<void>)[] = [
            ...attemptsList.map((a) => () => upsertAttemptInCloud(user.uid, a)),
            ...mistakesList.map((m) => () => upsertMistakeInCloud(user.uid, m)),
          ];
          const CHUNK_SIZE = 10;
          for (let i = 0; i < taskFactories.length; i += CHUNK_SIZE) {
            await Promise.all(
              taskFactories.slice(i, i + CHUNK_SIZE).map((fn) => fn())
            );
          }
        });
      }
    },
    [authUser, runCloudWrite, triggerDailyGoalCelebrationIfFirst]
  );

  const handleToggleBookmark = useCallback(
    (questionId: string) => {
      const prev = progressRef.current;
      const exists = prev.bookmarks.includes(questionId);
      const nextBookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [questionId, ...prev.bookmarks];

      const nextProgress: UserProgressState = { ...prev, bookmarks: nextBookmarks };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        void runCloudWrite((user) =>
          syncBookmarkInCloud(user.uid, questionId, !exists)
        );
      }
    },
    [authUser, runCloudWrite]
  );

  const handleToggleMistake = useCallback(
    (questionId: string) => {
      const bank = getLoadedQuestionBank();
      const q = bank?.QUESTION_BY_ID[questionId];
      if (!q) {
        void loadQuestionBank().then(() => setQuestionBankReady(true));
        return;
      }
      const prev = progressRef.current;
      const existing = prev.mistakes[questionId];
      const nextMistakes = { ...prev.mistakes };
      const shouldRemove = Boolean(existing && existing.status !== 'mastered');
      let createdEntry: MistakeEntry | null = null;

      if (shouldRemove) {
        delete nextMistakes[questionId];
      } else {
        createdEntry = {
          questionId,
          chapterId: q.chapterId,
          addedAt: existing?.addedAt ?? new Date().toISOString(),
          lastReviewedAt: new Date().toISOString(),
          status: 'needs-review',
          note: existing?.note ?? prev.notes[questionId] ?? '',
          source: existing?.source ?? 'manual',
          wrongStreak: existing?.wrongStreak ?? 0,
          correctStreak: 0,
        };
        nextMistakes[questionId] = createdEntry;
      }

      const nextProgress: UserProgressState = { ...prev, mistakes: nextMistakes };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        if (shouldRemove) {
          void runCloudWrite((user) => deleteMistakeInCloud(user.uid, questionId));
        } else if (createdEntry) {
          const entryToSave = createdEntry;
          void runCloudWrite((user) => upsertMistakeInCloud(user.uid, entryToSave));
        }
      }
    },
    [authUser, runCloudWrite]
  );

  const handleUpdateMistakeStatus = useCallback(
    (questionId: string, status: MistakeStatus) => {
      const prev = progressRef.current;
      const existing = prev.mistakes[questionId];
      if (!existing) return;

      const updated: MistakeEntry = {
        ...existing,
        status,
        lastReviewedAt: new Date().toISOString(),
      };

      const nextProgress: UserProgressState = {
        ...prev,
        mistakes: {
          ...prev.mistakes,
          [questionId]: updated,
        },
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        void runCloudWrite((user) => upsertMistakeInCloud(user.uid, updated));
      }
    },
    [authUser, runCloudWrite]
  );

  const handleRemoveMistake = useCallback(
    (questionId: string) => {
      const prev = progressRef.current;
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[questionId];
      const nextProgress: UserProgressState = { ...prev, mistakes: nextMistakes };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        void runCloudWrite((user) => deleteMistakeInCloud(user.uid, questionId));
      }
    },
    [authUser, runCloudWrite]
  );

  const handleUpdateNote = useCallback(
    (questionId: string, note: string) => {
      const clipped = note.slice(0, 2000);
      const prev = progressRef.current;
      const hasMistake = Boolean(prev.mistakes[questionId]);

      const nextNotes = { ...prev.notes, [questionId]: clipped };
      const nextMistakes = { ...prev.mistakes };
      if (nextMistakes[questionId]) {
        nextMistakes[questionId] = { ...nextMistakes[questionId], note: clipped };
      }
      const nextProgress: UserProgressState = {
        ...prev,
        notes: nextNotes,
        mistakes: nextMistakes,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        const targetUid = authUser.uid;
        if (noteTimersRef.current[questionId]) {
          window.clearTimeout(noteTimersRef.current[questionId]);
        }
        pendingNoteWritesRef.current[questionId] = { uid: targetUid, note: clipped };
        noteTimersRef.current[questionId] = window.setTimeout(() => {
          delete noteTimersRef.current[questionId];
          const pending = pendingNoteWritesRef.current[questionId];
          delete pendingNoteWritesRef.current[questionId];
          if (!pending) return;
          const latestHasMistake = Boolean(progressRef.current.mistakes[questionId]);
          void runCloudWrite((user) => {
            if (user.uid !== pending.uid) return Promise.resolve();
            return upsertNoteInCloud(user.uid, questionId, pending.note, latestHasMistake);
          });
        }, 1200);
      }
    },
    [authUser, progressRef, runCloudWrite]
  );

  const handleUpdateWhiteboard = useCallback(
    (questionId: string, whiteboard: QuestionWhiteboard | null) => {
      const prev = progressRef.current;
      const nextWhiteboards = { ...(prev.whiteboards ?? {}) };
      const hasContent = hasWhiteboardContent(whiteboard);
      if (!whiteboard || !hasContent) {
        delete nextWhiteboards[questionId];
      } else {
        nextWhiteboards[questionId] = whiteboard;
      }

      const nextProgress: UserProgressState = {
        ...prev,
        whiteboards: nextWhiteboards,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        const targetUid = authUser.uid;
        if (whiteboardTimersRef.current[questionId]) {
          window.clearTimeout(whiteboardTimersRef.current[questionId]);
        }
        const payloadToSync = whiteboard && hasContent ? whiteboard : null;
        pendingWhiteboardWritesRef.current[questionId] = {
          uid: targetUid,
          whiteboard: payloadToSync,
        };
        whiteboardTimersRef.current[questionId] = window.setTimeout(() => {
          delete whiteboardTimersRef.current[questionId];
          const pending = pendingWhiteboardWritesRef.current[questionId];
          delete pendingWhiteboardWritesRef.current[questionId];
          if (!pending) return;
          void runCloudWrite((user) => {
            if (user.uid !== pending.uid) return Promise.resolve();
            return upsertWhiteboardInCloud(user.uid, questionId, pending.whiteboard);
          });
        }, 700);
      }
    },
    [authUser, progressRef, runCloudWrite]
  );

  const handleSaveSession = useCallback(
    (session: StudySession) => {
      const prev = progressRef.current;
      const nextProgress: UserProgressState = {
        ...prev,
        sessions: [...prev.sessions, session],
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      setToastMessage('Session recorded to your performance trends.');

      if (session.chapterLabel.startsWith('Daily 10 NCERT Traps')) {
        saveTodayDailyChallengeResult({
          dateKey: getTodayKey(),
          completedAtIso: new Date().toISOString(),
          attempted: session.attempted,
          correct: session.correct,
          score: session.score,
          maxScore: session.maxScore,
        });
      }

      if (authUser) {
        void runCloudWrite((user) => saveSessionInCloud(user.uid, session));
      }
    },
    [authUser, runCloudWrite]
  );

  const handleSaveAiMistakeNote = useCallback(
    (note: AiMistakeNote) => {
      const prev = progressRef.current;
      const existingNotes = (prev.aiMistakeNotes ?? []).filter((n) => n.id !== note.id);
      const nextNotes = [note, ...existingNotes].sort((a, b) =>
        b.generatedAtIso.localeCompare(a.generatedAtIso)
      );
      const nextAnalyzed: Record<string, string> = {
        ...(prev.aiAnalyzedMistakes ?? {}),
        ...note.coveredMistakeVersions,
      };
      const nextProgress: UserProgressState = {
        ...prev,
        aiMistakeNotes: nextNotes,
        aiAnalyzedMistakes: nextAnalyzed,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        void runCloudWrite(async (user) => {
          await Promise.all([
            saveAiMistakeNoteInCloud(user.uid, note),
            upsertAiAnalyzedMistakesInCloud(
              user.uid,
              note.coveredMistakeVersions,
              note.id,
              note.viewedAtIso || note.generatedAtIso
            ),
          ]);
        });
      }
    },
    [authUser, runCloudWrite]
  );

  const handleMarkAiMistakeNoteAction = useCallback(
    (noteId: string, action: 'viewed' | 'downloaded') => {
      const prev = progressRef.current;
      const nowIso = new Date().toISOString();
      const target = (prev.aiMistakeNotes ?? []).find((n) => n.id === noteId);
      if (!target) return;

      const patch =
        action === 'downloaded'
          ? { downloadedAtIso: nowIso, viewedAtIso: target.viewedAtIso || nowIso }
          : { viewedAtIso: nowIso };

      const nextNotes = (prev.aiMistakeNotes ?? []).map((n) =>
        n.id === noteId ? { ...n, ...patch } : n
      );
      const nextAnalyzed: Record<string, string> = {
        ...(prev.aiAnalyzedMistakes ?? {}),
        ...target.coveredMistakeVersions,
      };
      const nextProgress: UserProgressState = {
        ...prev,
        aiMistakeNotes: nextNotes,
        aiAnalyzedMistakes: nextAnalyzed,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (authUser) {
        void runCloudWrite(async (user) => {
          await Promise.all([
            updateAiMistakeNoteTimestampsInCloud(user.uid, noteId, patch),
            upsertAiAnalyzedMistakesInCloud(
              user.uid,
              target.coveredMistakeVersions,
              noteId,
              nowIso
            ),
          ]);
        });
      }
    },
    [authUser, runCloudWrite]
  );

  const handleDeleteAiMistakeNote = useCallback(
    (noteId: string) => {
      const prev = progressRef.current;
      const nextNotes = (prev.aiMistakeNotes ?? []).filter((n) => n.id !== noteId);
      const nextProgress: UserProgressState = {
        ...prev,
        aiMistakeNotes: nextNotes,
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      setToastMessage('Archived note deleted.');

      if (authUser) {
        void runCloudWrite((user) => deleteAiMistakeNoteInCloud(user.uid, noteId));
      }
    },
    [authUser, runCloudWrite]
  );

  const handleRecordAiApiUsage = useCallback(
    (usage: RecordAiUsageLogInput) => {
      if (!authUser || isFirestoreWriteQuotaExhausted()) return;
      void recordAiUsageLogInCloud(authUser, usage).catch(() => undefined);
    },
    [authUser]
  );

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `know-your-ncert-backup-${getTodayKey()}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    setToastMessage('Progress backup exported.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<UserProgressState>;
        if (!parsed || typeof parsed !== 'object') {
          setToastMessage('Invalid backup file format.');
          return;
        }
        const restored: UserProgressState = {
          attempts: parsed.attempts ?? {},
          bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
          mistakes: parsed.mistakes ?? {},
          notes: parsed.notes ?? {},
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
          dailyActivity: parsed.dailyActivity ?? {},
          flashcardStatuses:
            parsed.flashcardStatuses && typeof parsed.flashcardStatuses === 'object'
              ? parsed.flashcardStatuses
              : {},
          aiMistakeNotes: Array.isArray(parsed.aiMistakeNotes)
            ? parsed.aiMistakeNotes
            : [],
          aiAnalyzedMistakes:
            parsed.aiAnalyzedMistakes && typeof parsed.aiAnalyzedMistakes === 'object'
              ? parsed.aiAnalyzedMistakes
              : {},
          blitzHighScore:
            typeof parsed.blitzHighScore === 'number' && Number.isFinite(parsed.blitzHighScore)
              ? Math.round(parsed.blitzHighScore)
              : 0,
          blitzBestStreak:
            typeof parsed.blitzBestStreak === 'number' && Number.isFinite(parsed.blitzBestStreak)
              ? Math.max(0, Math.round(parsed.blitzBestStreak))
              : 0,
          blitzGamesPlayed:
            typeof parsed.blitzGamesPlayed === 'number' && Number.isFinite(parsed.blitzGamesPlayed)
              ? Math.max(0, Math.round(parsed.blitzGamesPlayed))
              : 0,
          dailyGoal:
            typeof parsed.dailyGoal === 'number' &&
            Number.isFinite(parsed.dailyGoal) &&
            parsed.dailyGoal >= 5 &&
            parsed.dailyGoal <= 500
              ? Math.round(parsed.dailyGoal)
              : undefined,
          lastVisitedChapterId: parsed.lastVisitedChapterId,
          lastVisitedQuestionId: parsed.lastVisitedQuestionId,
          whiteboards: sanitizeWhiteboards(parsed.whiteboards),
        };
        progressRef.current = restored;
        setProgress(restored);
        if (authUser) {
          void runCloudWrite((user) => mergeProgressToCloud(user, restored));
          setToastMessage('Backup imported and synced to your account.');
        } else {
          setToastMessage('Progress restored successfully.');
        }
      } catch {
        setToastMessage('Could not parse backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    clearPendingEditorTimers({ flush: false });
    progressRef.current = EMPTY_PROGRESS;
    setProgress(EMPTY_PROGRESS);
    clearResumeCursors(resumeScopeKey);
    clearLegacyRevisionState();
    clearStudyPathStore();
    clearSpeedAnalytics();
    clearDailyChallengeResults();
    setResumeCursorVersion((v) => v + 1);
    setShowResetModal(false);
    if (authUser) {
      clearUserBackup(authUser.uid);
      void runCloudWrite((user) => resetCloudProgress(user));
      setToastMessage('Cloud and local study progress have been reset.');
    } else {
      saveProgress(EMPTY_PROGRESS);
      setToastMessage('All study progress has been reset.');
    }
  };

  const neetDaysLeft = useMemo(() => {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let targetYear = now.getFullYear();
    let targetDate = new Date(targetYear, 4, 2);
    if (todayMidnight.getTime() > targetDate.getTime()) {
      targetYear += 1;
      targetDate = new Date(targetYear, 4, 2);
    }
    return Math.round((targetDate.getTime() - todayMidnight.getTime()) / (24 * 60 * 60 * 1000));
  }, []);

  const totalQuestionsCount = useMemo(() => {
    const bank = getLoadedQuestionBank();
    return bank ? bank.ALL_QUESTIONS.length : CATALOG_TOTAL_QUESTIONS;
  }, [overrideVersion, questionBankReady]);

  const totalPyqCount = useMemo(() => {
    const bank = getLoadedQuestionBank();
    if (!bank) return CATALOG_TOTAL_PYQ_COUNT;
    return bank.ALL_QUESTIONS.filter((q) => q.section === 'pyq').length;
  }, [overrideVersion, questionBankReady]);

  const handleSubmitQuestionReport = useCallback(
    async (input: SubmitQuestionReportInput) => {
      if (!authUser) {
        setShowAuthModal(true);
        return;
      }
      await submitQuestionReportInCloud(authUser, input);
      setToastMessage('Report sent to Admin! Thank you for suggesting the correction.');
    },
    [authUser]
  );

  const handleSaveCustomQuestion = useCallback(
    async (input: SaveCustomQuestionInput): Promise<CustomQuestionRecord> => {
      if (!authUser) {
        throw new Error('Please sign in as admin to add or update questions.');
      }
      const bank = await loadQuestionBank();
      const saved = await saveCustomQuestionInCloud(authUser, input);
      if (auth.currentUser && auth.currentUser.emailVerified && !authUser.emailVerified) {
        setAuthUser(auth.currentUser);
        setSyncRetryNonce((n) => n + 1);
      }
      const nextList = [
        saved,
        ...bank.getActiveCustomQuestions().filter((q) => q.questionId !== saved.questionId),
      ].sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
      bank.applyCustomQuestions(nextList);
      setCustomQuestions(nextList);
      setQuestionBankReady(true);
      setOverrideVersion((v) => v + 1);
      return saved;
    },
    [authUser]
  );

  const handleDeleteCustomQuestion = useCallback(
    async (questionId: string): Promise<void> => {
      if (!authUser) {
        throw new Error('Please sign in as admin to delete custom questions.');
      }
      const bank = await loadQuestionBank();
      await deleteCustomQuestionInCloud(authUser, questionId);
      const nextList = bank.getActiveCustomQuestions().filter(
        (q) => q.questionId !== questionId
      );
      bank.applyCustomQuestions(nextList);
      setCustomQuestions(nextList);
      setQuestionBankReady(true);
      setOverrideVersion((v) => v + 1);
      setToastMessage('Custom question deleted from live question bank.');
    },
    [authUser]
  );

  const handleSaveQuestionOverride = useCallback(
    async (input: SaveQuestionOverrideInput, linkedReportId?: string) => {
      if (!authUser) return;
      const bank = await loadQuestionBank();

      // If admin uses "Fix Live" on an admin-created custom question, update the custom question directly
      if (bank.isCustomQuestion(input.questionId)) {
        const existing = bank.getActiveCustomQuestions().find(
          (q) => q.questionId === input.questionId
        );
        if (existing) {
          await handleSaveCustomQuestion({
            questionId: existing.questionId,
            chapterId: input.chapterId,
            section: input.section,
            number: existing.number,
            prompt: input.prompt,
            assertion: input.assertion,
            reason: input.reason,
            options: input.options,
            correctIndex: input.correctIndex,
            ncertRef: input.ncertRef,
            explanation: input.explanation,
          });
          if (linkedReportId) {
            await updateQuestionReportByAdmin(linkedReportId, {
              status: 'resolved',
            }).catch(() => undefined);
          }
          setToastMessage(
            linkedReportId
              ? 'Custom question updated live & student report marked as Resolved!'
              : 'Custom question updated live for all students!'
          );
          return;
        }
      }

      const saved = await saveQuestionOverrideInCloud(authUser, input);
      if (auth.currentUser && auth.currentUser.emailVerified && !authUser.emailVerified) {
        setAuthUser(auth.currentUser);
        setSyncRetryNonce((n) => n + 1);
      }
      const nextOverrides = {
        ...bank.getActiveQuestionOverrides(),
        [saved.questionId]: saved,
      };
      bank.applyQuestionOverrides(nextOverrides);
      reconcileAttemptsWithOverrides(nextOverrides);
      setQuestionBankReady(true);
      setOverrideVersion((v) => v + 1);

      if (linkedReportId) {
        await updateQuestionReportByAdmin(linkedReportId, {
          status: 'resolved',
        }).catch(() => undefined);
      }
      setToastMessage(
        linkedReportId
          ? 'Live question fix published online & student report marked as Resolved!'
          : 'Live question fix published online for all students!'
      );
    },
    [authUser, handleSaveCustomQuestion, reconcileAttemptsWithOverrides]
  );

  const handleRevertQuestionOverride = useCallback(
    async (questionId: string) => {
      if (!authUser) return;
      const bank = await loadQuestionBank();
      await deleteQuestionOverrideInCloud(authUser, questionId);
      const next = { ...bank.getActiveQuestionOverrides() };
      delete next[questionId];
      bank.applyQuestionOverrides(next);
      setQuestionBankReady(true);
      setOverrideVersion((v) => v + 1);
      setToastMessage('Question reverted to its factory NCERT original.');
    },
    [authUser]
  );

  const handleQuickApplySuggestedOption = useCallback(
    async (report: QuestionReport) => {
      if (!authUser) return;
      const bank = await loadQuestionBank();
      const liveQ = bank.QUESTION_BY_ID[report.questionId];
      if (!liveQ) {
        setToastMessage('Could not locate question in memory.');
        return;
      }
      if (
        report.suggestedOptionIndex < 0 ||
        report.suggestedOptionIndex >= liveQ.options.length
      ) {
        return;
      }
      try {
        await handleSaveQuestionOverride(
          {
            questionId: liveQ.id,
            chapterId: liveQ.chapterId,
            section: liveQ.section,
            prompt: liveQ.prompt,
            assertion: liveQ.assertion ?? '',
            reason: liveQ.reason ?? '',
            options: [...liveQ.options],
            correctIndex: report.suggestedOptionIndex,
            ncertRef: liveQ.ncertRef ?? '',
            explanation: liveQ.explanation ?? '',
          },
          report.id
        );
      } catch (err) {
        setToastMessage(
          err instanceof Error
            ? err.message
            : 'Could not publish question fix right now.'
        );
      }
    },
    [authUser, handleSaveQuestionOverride]
  );

  const navGroups = getNavGroups({
    isAdmin,
    totalPyqCount,
    sessionsCount: progress.sessions.length,
    activeMistakeCount,
    unanalyzedMistakeCount,
    notedQuestionCount,
    bookmarksCount: progress.bookmarks.length,
    customQuestionsCount: customQuestions.length,
    adminUsersCount: adminUsers.length,
    pendingAdminReportCount,
    adminReportsCount: adminReports.length,
    adminAiUsageLogsCount: adminAiUsageLogs.length,
  });

  const shareCardMetrics = useMemo(() => {
    const attemptList = Object.values(progress.attempts);
    const totalAtt = attemptList.length;
    const totalCorrect = attemptList.filter((a) => a.isCorrect).length;
    const totalWrong = attemptList.filter((a) => !a.isCorrect).length;
    const accuracy = totalAtt > 0 ? Math.round((totalCorrect / totalAtt) * 100) : 0;
    const neetRawScore = totalCorrect * 4 - totalWrong * 1;
    const projectedScore =
      totalAtt > 0
        ? Math.max(0, Math.min(720, Math.round((neetRawScore / (totalAtt * 4)) * 720)))
        : 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 365; i++) {
      const check = new Date(today);
      check.setDate(today.getDate() - i);
      const key = `${check.getFullYear()}-${String(check.getMonth() + 1).padStart(2, '0')}-${String(check.getDate()).padStart(2, '0')}`;
      if (progress.dailyActivity[key]?.attempted > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    const todayAttempted = progress.dailyActivity[getTodayKey()]?.attempted ?? 0;
    return {
      totalAttempted: totalAtt,
      accuracy,
      projectedScore,
      streak,
      todayAttempted,
    };
  }, [progress]);

  const topBarTitle =
    activeView === 'dashboard'
      ? 'Dashboard'
      : activeView === 'analysis'
      ? 'Performance Analysis'
      : activeView === 'chapters'
      ? 'Chapters'
      : activeView === 'study-path'
      ? 'Study Path'
      : activeView === 'linewise'
      ? 'NCERT LineWise'
      : activeView === 'organic-lab'
      ? 'Organic Lab'
      : activeView === 'bio-lab'
      ? 'Bio Lab'
      : activeView === 'bio-vault'
      ? 'Bio Master Vault'
      : activeView === 'inorganic-vault'
      ? 'Inorganic Master Vault'
      : activeView === 'notes'
      ? 'Short Notes (PCB)'
      : activeView === 'revision'
      ? 'Flashcards'
      : activeView === 'pyq'
      ? 'NEET PYQs (37 Years)'
      : activeView === 'builder'
      ? 'Mock Test Builder'
      : activeView === 'my-tests'
      ? 'My Tests'
      : activeView === 'mistakes'
      ? 'Mistake Notebook'
      : activeView === 'ai-notes'
      ? 'AI Mistake Analysis'
      : activeView === 'my-notes'
      ? 'My Notes & Whiteboards'
      : activeView === 'bookmarks'
      ? 'Bookmarks'
      : activeView === 'admin-add-questions'
      ? 'Admin · Add Questions'
      : activeView === 'admin-users'
      ? 'Admin · Registered Users'
      : activeView === 'admin-reports'
      ? 'Admin · Question Reports'
      : activeView === 'admin-api'
      ? 'Admin · Gemini API Limits'
      : 'Practice Session';

  const userInitials = useMemo(() => {
    if (!authUser) return '';
    const src = authUser.displayName || authUser.email || 'U';
    return src
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? '')
      .join('');
  }, [authUser]);

  const renderSidebarContent = (layoutPrefix: 'desktop' | 'mobile') => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b-2 border-zinc-200/90 dark:border-zinc-800/90 shrink-0">
        <button
          onClick={() => navigateTo('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <span className="w-9 h-9 rounded-2xl bg-emerald-500 border-2 border-emerald-600 border-b-[4px] border-b-emerald-700 text-white flex items-center justify-center text-xs font-black tracking-tight shrink-0 transition-transform group-active:translate-y-[2px]">
            KN
          </span>
          <div className="leading-tight">
            <div className="text-[14.5px] font-black tracking-tight text-zinc-800 dark:text-zinc-50 whitespace-nowrap">
              Know Your NCERT
            </div>
            <div className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400">
              NEET PCB · {CATALOG_TOTAL_CHAPTERS} Ch.
            </div>
          </div>
        </button>

        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 active:translate-y-[1px] active:border-b-2 cursor-pointer"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Grouped Main Navigation */}
      <nav className="flex-1 px-3 py-3.5 space-y-4 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-1">
            <p className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
              {group.groupLabel}
            </p>
            {group.items.map((item) => {
              const isActive =
                activeView === item.id ||
                (activeView === 'practice' && previousView === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`relative w-full px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer border-2 ${
                    isActive
                      ? 'border-transparent text-emerald-700 dark:text-emerald-300 font-extrabold'
                      : 'border-transparent text-zinc-600 dark:text-zinc-400 font-bold hover:bg-zinc-100/80 dark:hover:bg-[#19191D]/80 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`${layoutPrefix}-sidebar-active-bg`}
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-2xl border-2 border-b-[3px] border-emerald-400/90 dark:border-emerald-600/80 border-b-emerald-500 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/45"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`relative z-10 text-xs font-mono font-extrabold tabular-nums ${
                        isActive
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Account, Progress & Utility Footer */}
      <div className="p-4 border-t-2 border-zinc-200 dark:border-zinc-800/90 space-y-3.5 shrink-0">
        {/* Account & Cross-Device Sync Block */}
        {authUser ? (
          <div className="p-3 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#15161F] space-y-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {authUser.photoURL ? (
                <img
                  src={authUser.photoURL}
                  alt={authUser.displayName ?? 'Profile'}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full border-2 border-emerald-300 dark:border-emerald-700 object-cover shrink-0"
                />
              ) : (
                <span className="w-8 h-8 rounded-full bg-emerald-500 border-b-2 border-emerald-700 text-white text-[11px] font-black flex items-center justify-center shrink-0">
                  {userInitials}
                </span>
              )}
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {authUser.displayName || 'Student'}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {authUser.email}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1.5 border-t border-zinc-200/70 dark:border-zinc-800/80 text-[11px]">
              <AnimatePresence mode="wait" initial={false}>
                {syncState === 'syncing' || syncState === 'connecting' ? (
                  <motion.span
                    key="syncing"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400"
                  >
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Syncing...</span>
                  </motion.span>
                ) : syncState === 'offline' ? (
                  <motion.button
                    key="offline"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14 }}
                    type="button"
                    onClick={() => {
                      autoRetryCountRef.current = 0;
                      setSyncRetryNonce((n) => n + 1);
                    }}
                    className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                    title="Retry cloud sync"
                  >
                    <CloudOff className="w-3 h-3 text-amber-500" />
                    <span>Offline · Retry</span>
                  </motion.button>
                ) : syncState === 'error' ? (
                  <motion.span
                    key="error"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400"
                  >
                    <CloudOff className="w-3 h-3 text-amber-500" />
                    <span>Sync paused</span>
                  </motion.span>
                ) : syncState === 'local' ? (
                  <motion.span
                    key="local"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400"
                  >
                    <CloudOff className="w-3 h-3 text-amber-500" />
                    <span>Local mode</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="synced"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"
                  >
                    <SyncCheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Cloud synced</span>
                  </motion.span>
                )}
              </AnimatePresence>

              <button
                onClick={handleSignOut}
                disabled={authBusy}
                className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <button
              onClick={() => {
                setAuthFormError(null);
                setAuthOfferNewTab(false);
                setShowAuthModal(true);
              }}
              disabled={authBusy || !authReady}
              className="w-full px-3 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-xs font-black uppercase tracking-wide text-white transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {authBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
              )}
              <span>Sign in / Sync</span>
            </button>
            <p className="text-[11px] font-bold text-center text-zinc-400 dark:text-zinc-500">
              Sync progress across devices
            </p>
          </div>
        )}

        <PWAInstallButton
          variant="sidebar"
          onInstalled={() =>
            setToastMessage('Know Your NCERT installed! Launch it anytime from your home screen.')
          }
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400">
            <span className="uppercase tracking-wider">Syllabus Progress</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {totalAttempted}/{totalQuestionsCount}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 p-0.5 overflow-hidden">
            <div
              className="relative h-full rounded-full bg-emerald-500 transition-all duration-300 overflow-hidden"
              style={{
                width: `${Math.min(
                  100,
                  (totalAttempted / totalQuestionsCount) * 100
                )}%`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute top-[1.5px] left-1 right-1 h-[2.5px] rounded-full bg-white/40"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 pt-1">
          <button
            onClick={handleToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -180, opacity: 0.6 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="inline-flex items-center justify-center"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.span>
          </button>

          <button
            onClick={handleExportProgress}
            title="Export Progress Backup (JSON)"
            className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            title="Import Progress Backup (JSON)"
            className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowResetModal(true)}
            title="Reset All Progress"
            className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-red-500 hover:border-red-500/40 active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleImportFile}
          className="hidden"
        />
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F7FB] dark:bg-[#0B0C11] text-zinc-900 dark:text-zinc-100 flex">
        {/* Desktop Sidebar */}
        <aside className="kyn-app-chrome hidden lg:flex lg:flex-col w-60 fixed inset-y-0 left-0 border-r-2 border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#111218] z-30">
          {renderSidebarContent('desktop')}
        </aside>

        {/* Mobile Slide-Over Sidebar */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="fixed inset-0 bg-black/55"
                onClick={() => setMobileMenuOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.18, ease: MOTION_EASE }}
                className="relative w-64 max-w-[80vw] bg-white dark:bg-[#101013] border-r-2 border-zinc-200 dark:border-zinc-800 h-full pt-safe pb-safe z-10"
              >
                {renderSidebarContent('mobile')}
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Main Content Shell */}
        <div className="kyn-app-shell flex-1 lg:pl-60 flex flex-col min-w-0">
          {/* Top Utility Header */}
          <header className="kyn-app-chrome sticky top-0 z-20 h-[calc(3.75rem+env(safe-area-inset-top,0px))] pt-safe px-3 sm:px-6 lg:px-8 border-b-2 border-zinc-200/90 dark:border-zinc-800/90 bg-[#F6F7FB]/98 dark:bg-[#0B0C11]/98 lg:bg-[#F6F7FB]/92 lg:dark:bg-[#0B0C11]/92 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer shrink-0"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 stroke-[2.4]" />
              </button>
              <span className="text-[14px] sm:text-[15px] font-black tracking-tight text-zinc-800 dark:text-zinc-50 truncate">
                {topBarTitle}
              </span>
              <span
                title="Days remaining to NEET UG"
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-xl text-[11px] sm:text-[11.5px] font-extrabold border-2 border-b-[3px] border-emerald-300 dark:border-emerald-700/80 border-b-emerald-400 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0"
              >
                <span className="font-mono font-black tabular-nums">{neetDaysLeft}d</span>
                <span className="hidden sm:inline font-sans opacity-90">to NEET</span>
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {syncState === 'syncing' || syncState === 'connecting' ? (
                <span
                  role="status"
                  title="Syncing progress to cloud"
                  className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-500 dark:text-zinc-400 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  <span className="hidden sm:inline">Syncing</span>
                </span>
              ) : syncState === 'offline' ? (
                <button
                  type="button"
                  onClick={() => {
                    autoRetryCountRef.current = 0;
                    setSyncRetryNonce((n) => n + 1);
                  }}
                  title="Offline · Tap to retry cloud sync"
                  className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                >
                  <CloudOff className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Offline</span>
                </button>
              ) : syncState === 'error' ? (
                <button
                  type="button"
                  onClick={() => {
                    autoRetryCountRef.current = 0;
                    setSyncRetryNonce((n) => n + 1);
                  }}
                  title="Cloud sync paused · Tap to retry"
                  className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                >
                  <CloudOff className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Sync paused</span>
                </button>
              ) : !authUser || syncState === 'local' ? (
                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  title="Local mode · Sign in to sync across devices"
                  className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:border-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
                >
                  <CloudOff className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="hidden sm:inline">Local</span>
                </button>
              ) : (
                <span
                  role="status"
                  title="Progress synced to cloud"
                  className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <SyncCheckIcon className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="hidden sm:inline">Synced</span>
                </span>
              )}

              <button
                type="button"
                onClick={() => setShowGlobalSearch(true)}
                aria-label="Search NCERT"
                className="h-9 px-2.5 sm:px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-400 dark:hover:border-emerald-500 active:translate-y-[1px] active:border-b-2 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                <span className="hidden sm:inline font-sans">Search</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono font-extrabold tabular-nums rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={handleToggleTheme}
                className="h-9 w-9 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-300 dark:hover:border-amber-600 active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center shrink-0 cursor-pointer"
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                <motion.span
                  key={theme}
                  initial={{ rotate: -180, opacity: 0.6 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE }}
                  className="inline-flex items-center justify-center"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 stroke-[2.4]" /> : <Moon className="w-4 h-4 stroke-[2.4]" />}
                </motion.span>
              </button>
            </div>
          </header>

          {/* Dismissible Cloud Sync Unavailable Banner */}
          <AnimatePresence>
            {cloudSyncUnavailable && !cloudBannerDismissed && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: MOTION_EASE }}
                role="status"
                className="border-b border-amber-500/25 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
              >
                <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs font-medium">
                  <div className="flex items-center gap-2 min-w-0">
                    <CloudOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Cloud sync abhi available nahi hai.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCloudBannerDismissed(true)}
                    aria-label="Dismiss cloud sync notice"
                    className="p-1 rounded-md text-amber-700/80 dark:text-amber-300/80 hover:text-amber-950 dark:hover:text-amber-100 hover:bg-amber-500/15 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Workspace Container */}
          <main
            className={`kyn-app-main flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-7 ${
              activeView === 'practice'
                ? 'pb-[calc(2rem+env(safe-area-inset-bottom,0px))]'
                : 'pb-[calc(6rem+env(safe-area-inset-bottom,0px))] lg:pb-8'
            }`}
          >
            <div key={activeView} className="kyn-tab-enter">
              <Suspense
                fallback={
                  <ViewLoadingSkeleton
                    variant={
                      VAULT_MENU_VIEW_IDS.has(activeView)
                        ? 'vault'
                        : activeView === 'notes' ||
                          activeView === 'chapters' ||
                          activeView === 'pyq' ||
                          activeView === 'my-notes' ||
                          activeView === 'bookmarks' ||
                          activeView === 'mistakes'
                        ? 'notes'
                        : 'default'
                    }
                  />
                }
              >
              {legacyViewRedirect ? (
                <Navigate to={legacyViewRedirect} replace />
              ) : (
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ViewErrorBoundary viewName="Dashboard" resetKey={location.pathname}>
                        <DashboardView
                          progress={progress}
                        resumeCursors={resumeCursors}
                        isAdmin={isAdmin}
                        authUser={authUser}
                        neetProfile={neetProfile}
                        onStartChapter={startChapterPractice}
                        onStartMistakeDrill={(customQs) =>
                          customQs && customQs.length > 0
                            ? startMistakeDrill(undefined, 'active', customQs)
                            : startMistakeDrill()
                        }
                        onStartDueMistakes={(ids) => void startDueMistakesDrill(ids)}
                        onStartDailyChallenge={() => void startDailyChallenge()}
                        questionBankReady={questionBankReady}
                        onOpenGoalSetup={() => setShowOnboardingModal(true)}
                        onSelectTargetYear={(yr) => {
                          const next = {
                            ...neetProfile,
                            targetYear: yr,
                            completed: true,
                            updatedAtIso: new Date().toISOString(),
                          };
                          setNeetProfile(next);
                          saveNeetGoalProfile(next);
                        }}
                        onOpenGlobalSearch={() => setShowGlobalSearch(true)}
                        onOpenChaptersWithSubject={(subj) => {
                          setChaptersInitialSubject(subj);
                          navigateTo('chapters');
                        }}
                        onOpenShareCard={() => setShowShareCardModal(true)}
                        onOpenView={navigateTo}
                        onOpenRevisionHub={(tab) => {
                          setRevisionTab(tab);
                          navigateTo('revision');
                        }}
                        onRecordAttempt={handleRecordAttempt}
                        onUpdateDailyGoal={handleUpdateDailyGoal}
                        onNotify={(msg) => setToastMessage(msg)}
                      />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/analysis"
                    element={
                      <ViewErrorBoundary viewName="Analysis" resetKey={location.pathname}>
                        <AnalysisView
                          progress={progress}
                          resumeCursors={resumeCursors}
                          onStartChapter={startChapterPractice}
                          onStartMistakeDrill={() => startMistakeDrill()}
                          onUpdateDailyGoal={handleUpdateDailyGoal}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/chapters"
                    element={
                      <ViewErrorBoundary viewName="Chapters" resetKey={location.pathname}>
                        <ChaptersView
                          progress={progress}
                          resumeCursors={resumeCursors}
                          initialSubject={chaptersInitialSubject}
                          onClearInitialSubject={() => setChaptersInitialSubject(undefined)}
                          onStartChapter={startChapterPractice}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/study-path"
                    element={
                      <ViewErrorBoundary viewName="Study Path" resetKey={location.pathname}>
                        <StudyPathView
                          progress={progress}
                          onRecordAttempt={handleRecordAttempt}
                          onToggleBookmark={handleToggleBookmark}
                          onSaveSession={handleSaveSession}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/linewise"
                    element={
                      <ViewErrorBoundary viewName="LineWise" resetKey={location.pathname}>
                        <LineWiseView
                          authUser={authUser}
                          isAdmin={isAdmin}
                          onNotify={(msg) => setToastMessage(msg)}
                          onRecordApiUsage={(u) =>
                            handleRecordAiApiUsage({
                              id: u.requestId,
                              model: u.model,
                              subjectScope: 'all',
                              mistakesCount: 0,
                              promptTokens: u.promptTokens,
                              outputTokens: u.outputTokens,
                              totalTokens: u.totalTokens,
                              latencyMs: u.latencyMs,
                              status: u.status,
                              httpStatus: u.httpStatus,
                              pacificDateKey: u.pacificDateKey,
                            })
                          }
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/organic-lab"
                    element={
                      <ViewErrorBoundary viewName="Organic Lab" resetKey={location.pathname}>
                        <OrganicLabView
                          introTriggerNonce={organicLabIntroNonce}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/bio-lab"
                    element={
                      <ViewErrorBoundary viewName="Bio Lab" resetKey={location.pathname}>
                        <BioLabView
                          introTriggerNonce={bioLabIntroNonce}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/bio-vault"
                    element={
                      <ViewErrorBoundary viewName="Bio Master Vault" resetKey={location.pathname}>
                        <BioVaultView onNotify={(msg) => setToastMessage(msg)} />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/inorganic-vault"
                    element={
                      <ViewErrorBoundary viewName="Inorganic Master Vault" resetKey={location.pathname}>
                        <InorganicVaultView onNotify={(msg) => setToastMessage(msg)} />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/notes"
                    element={
                      <ViewErrorBoundary viewName="Short Notes" resetKey={location.pathname}>
                        <ShortNotesView
                          isAdmin={isAdmin}
                          authUser={authUser}
                          initialSearchQuery={shortNotesInitialQuery}
                          onClearInitialSearchQuery={() => setShortNotesInitialQuery('')}
                          onStartChapter={startChapterPractice}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/revision"
                    element={
                      <ViewErrorBoundary viewName="Revision Hub" resetKey={location.pathname}>
                        <RevisionHubView
                          progress={progress}
                          initialTab={revisionTab}
                          initialCardId={revisionInitialCardId}
                          onClearInitialCardId={() => setRevisionInitialCardId(null)}
                          onStartChapter={startChapterPractice}
                          onRecordAttempt={handleRecordAttempt}
                          onUpdateFlashcardStatus={handleUpdateFlashcardStatus}
                          onRecordBlitzFinish={handleRecordBlitzFinish}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/pyq"
                    element={
                      <ViewErrorBoundary viewName="PYQ" resetKey={location.pathname}>
                        <PyqView
                          progress={progress}
                          resumeCursors={resumeCursors}
                          onStartChapter={startChapterPractice}
                          onStartCustomMock={startCustomMock}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/builder"
                    element={
                      <ViewErrorBoundary viewName="Mock Test Builder" resetKey={location.pathname}>
                        <MockTestBuilderView
                          progress={progress}
                          onStartCustomMock={startCustomMock}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/my-tests"
                    element={
                      <ViewErrorBoundary viewName="My Tests" resetKey={location.pathname}>
                        <MyTestsView
                          progress={progress}
                          onStartChapter={startChapterPractice}
                          onOpenMockBuilder={() => navigateTo('builder')}
                          onOpenChapters={() => navigateTo('chapters')}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/mistakes"
                    element={
                      <ViewErrorBoundary viewName="Mistake Notebook" resetKey={location.pathname}>
                        <MistakeNotebookView
                          progress={progress}
                          overrideVersion={overrideVersion}
                          onStartMistakeDrill={startMistakeDrill}
                          onUpdateMistakeStatus={handleUpdateMistakeStatus}
                          onRemoveMistake={handleRemoveMistake}
                          onToggleBookmark={handleToggleBookmark}
                          onUpdateNote={handleUpdateNote}
                          onUpdateWhiteboard={handleUpdateWhiteboard}
                          onBrowseChapters={() => navigateTo('chapters')}
                          onReportQuestion={(q) => setReportingQuestion(q)}
                          onAdminEditQuestion={
                            isAdmin
                              ? (q) => setEditingQuestionTarget({ question: q })
                              : undefined
                          }
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/ai-notes"
                    element={
                      <ViewErrorBoundary viewName="AI Mistake Analysis" resetKey={location.pathname}>
                        <AiMistakeAnalysisView
                          progress={progress}
                          overrideVersion={overrideVersion}
                          onSaveGeneratedNote={handleSaveAiMistakeNote}
                          onMarkNoteAction={handleMarkAiMistakeNoteAction}
                          onDeleteNote={handleDeleteAiMistakeNote}
                          onRecordApiUsage={handleRecordAiApiUsage}
                          onBrowseChapters={() => navigateTo('chapters')}
                          onNotify={(msg) => setToastMessage(msg)}
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/my-notes"
                    element={
                      <ViewErrorBoundary viewName="My Notes" resetKey={location.pathname}>
                        <MyNotesView
                          progress={progress}
                          overrideVersion={overrideVersion}
                          onStartNotesDrill={startNotesDrill}
                          onToggleBookmark={handleToggleBookmark}
                          onToggleMistake={handleToggleMistake}
                          onUpdateNote={handleUpdateNote}
                          onUpdateWhiteboard={handleUpdateWhiteboard}
                          onBrowseChapters={() => navigateTo('chapters')}
                          onReportQuestion={(q) => setReportingQuestion(q)}
                          onAdminEditQuestion={
                            isAdmin
                              ? (q) => setEditingQuestionTarget({ question: q })
                              : undefined
                          }
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/bookmarks"
                    element={
                      <ViewErrorBoundary viewName="Bookmarks" resetKey={location.pathname}>
                        <BookmarksView
                          progress={progress}
                          overrideVersion={overrideVersion}
                          onStartBookmarkDrill={startBookmarkDrill}
                          onToggleBookmark={handleToggleBookmark}
                          onToggleMistake={handleToggleMistake}
                          onUpdateNote={handleUpdateNote}
                          onUpdateWhiteboard={handleUpdateWhiteboard}
                          onBrowseChapters={() => navigateTo('chapters')}
                          onReportQuestion={(q) => setReportingQuestion(q)}
                          onAdminEditQuestion={
                            isAdmin
                              ? (q) => setEditingQuestionTarget({ question: q })
                              : undefined
                          }
                        />
                      </ViewErrorBoundary>
                    }
                  />
                  <Route
                    path="/admin/add-questions"
                    element={
                      !authReady ? (
                        <ViewLoadingSkeleton />
                      ) : !isAdmin ? (
                        <Navigate to="/dashboard" replace />
                      ) : (
                        <ViewErrorBoundary viewName="Admin Add Questions" resetKey={location.pathname}>
                          <AdminAddQuestionsView
                            authUser={authUser}
                            customQuestions={customQuestions}
                            overrideVersion={overrideVersion}
                            onSaveCustomQuestion={handleSaveCustomQuestion}
                            onDeleteCustomQuestion={handleDeleteCustomQuestion}
                            onOpenQuestionInPractice={(chId, sec, qId) =>
                              startChapterPractice(chId, 'study', sec, {
                                resumeQuestionId: qId,
                                exactQuestionJump: true,
                              })
                            }
                            onRefreshAuthUser={handleRefreshAuthUser}
                            onNotify={(msg) => setToastMessage(msg)}
                          />
                        </ViewErrorBoundary>
                      )
                    }
                  />
                  <Route
                    path="/admin/users"
                    element={
                      !authReady ? (
                        <ViewLoadingSkeleton />
                      ) : !isAdmin ? (
                        <Navigate to="/dashboard" replace />
                      ) : (
                        <ViewErrorBoundary viewName="Admin Users" resetKey={location.pathname}>
                          <AdminUsersView
                            authUser={authUser}
                            users={adminUsers}
                            reports={adminReports}
                            onRefreshUsers={handleRefreshAdminUsers}
                            onRefreshAuthUser={handleRefreshAuthUser}
                            onNotify={(msg) => setToastMessage(msg)}
                          />
                        </ViewErrorBoundary>
                      )
                    }
                  />
                  <Route
                    path="/admin/reports"
                    element={
                      !authReady ? (
                        <ViewLoadingSkeleton />
                      ) : !isAdmin ? (
                        <Navigate to="/dashboard" replace />
                      ) : (
                        <ViewErrorBoundary viewName="Admin Reports" resetKey={location.pathname}>
                          <AdminReportsView
                            authUser={authUser}
                            reports={adminReports}
                            overrideVersion={overrideVersion}
                            onUpdateStatus={handleUpdateReportStatus}
                            onUpdateAdminNote={handleUpdateReportAdminNote}
                            onDeleteReport={handleDeleteReport}
                            onEditQuestion={(q, rep) =>
                              setEditingQuestionTarget({ question: q, report: rep })
                            }
                            onQuickApplySuggestedOption={handleQuickApplySuggestedOption}
                            onOpenQuestionInPractice={(chId, sec, qId) =>
                              startChapterPractice(chId, 'study', sec, {
                                resumeQuestionId: qId,
                                exactQuestionJump: true,
                              })
                            }
                            onRefreshAuthUser={handleRefreshAuthUser}
                            onNotify={(msg) => setToastMessage(msg)}
                          />
                        </ViewErrorBoundary>
                      )
                    }
                  />
                  <Route
                    path="/admin/api"
                    element={
                      !authReady ? (
                        <ViewLoadingSkeleton />
                      ) : !isAdmin ? (
                        <Navigate to="/dashboard" replace />
                      ) : (
                        <ViewErrorBoundary viewName="Admin API Usage" resetKey={location.pathname}>
                          <AdminApiUsageView
                            authUser={authUser}
                            usageLogs={adminAiUsageLogs}
                            onRefreshLogs={handleRefreshAdminAiUsageLogs}
                            onDeleteLog={handleDeleteAdminAiUsageLog}
                            onRefreshAuthUser={handleRefreshAuthUser}
                            onNotify={(msg) => setToastMessage(msg)}
                          />
                        </ViewErrorBoundary>
                      )
                    }
                  />
                  <Route
                    path="/practice"
                    element={
                      sessionConfig ? (
                        <ViewErrorBoundary
                          viewName="Practice Session"
                          resetKey={sessionConfig.id}
                          onError={handlePracticeBoundaryError}
                        >
                          <PracticeSessionView
                            key={sessionConfig.id}
                            config={sessionConfig}
                            progress={progress}
                            resumeScopeKey={resumeScopeKey}
                            overrideVersion={overrideVersion}
                            onExit={handleExitPractice}
                            onRecordAttempt={handleRecordAttempt}
                            onRecordBatchAttempts={handleRecordBatchAttempts}
                            onVisitQuestion={handleVisitQuestion}
                            onToggleBookmark={handleToggleBookmark}
                            onToggleMistake={handleToggleMistake}
                            onUpdateNote={handleUpdateNote}
                            onUpdateWhiteboard={handleUpdateWhiteboard}
                            onSaveSession={handleSaveSession}
                            onReportQuestion={handleReportPracticeQuestion}
                            onAdminEditQuestion={isAdmin ? handleAdminEditPracticeQuestion : undefined}
                            onRecordApiUsage={handleRecordAiApiUsage}
                            onSwitchMode={handleSwitchPracticeMode}
                            onStartFocusedDrill={(title, questions, mode = 'study') =>
                              startCustomMock({ title, questions, mode })
                            }
                            onOpenChapterStudy={(chapterId) =>
                              startChapterPractice(chapterId, 'study', 'all')
                            }
                          />
                        </ViewErrorBoundary>
                      ) : (
                        <Navigate to="/dashboard" replace />
                      )
                    }
                  />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              )}
              </Suspense>
            </div>
          </main>

          {/* Website Footer */}
          <footer
            className={`kyn-app-chrome w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 ${
              activeView === 'practice'
                ? ''
                : 'mb-[calc(4rem+env(safe-area-inset-bottom,0px))] lg:mb-0'
            }`}
          >
            <span>Know Your NCERT · Zoology, Botany, Chemistry &amp; Physics</span>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              Made by Sahil
            </span>
          </footer>
        </div>

        {/* Animated Radial Vault Popup Menu (mobile) */}
        {activeView !== 'practice' && (
          <VaultRadialOverlay
            open={vaultMenuOpen}
            activeView={activeView}
            onClose={() => setVaultMenuOpen(false)}
            onSelect={(view) => {
              setVaultMenuOpen(false);
              navigateTo(view);
            }}
          />
        )}

        {/* Persistent Mobile Bottom Navigation Bar */}
        {activeView !== 'practice' && (
          <nav
            aria-label="Mobile navigation"
            className="kyn-app-chrome lg:hidden fixed bottom-0 inset-x-0 z-50 border-t-2 border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#111218] pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.04)]"
          >
            <div className="flex items-center justify-between h-16 px-2 gap-1 max-w-xl mx-auto">
              {mobileBottomTabs.slice(0, 2).map((tab) => {
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateTo(tab.id)}
                    className={`relative flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl border-2 text-[11px] leading-[1.2] tracking-normal transition-all active:translate-y-[1px] cursor-pointer ${
                      isActive
                        ? 'border-emerald-400 dark:border-emerald-600 border-b-[3px] border-b-emerald-500 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/55 text-emerald-700 dark:text-emerald-300 font-black'
                        : 'border-transparent text-zinc-500 dark:text-zinc-400 font-extrabold hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
              <VaultCenterButton
                open={vaultMenuOpen}
                isVaultViewActive={VAULT_MENU_VIEW_IDS.has(activeView)}
                onToggle={() => setVaultMenuOpen((o) => !o)}
              />
              {mobileBottomTabs.slice(2).map((tab) => {
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateTo(tab.id)}
                    className={`relative flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl border-2 text-[11px] leading-[1.2] tracking-normal transition-all active:translate-y-[1px] cursor-pointer ${
                      isActive
                        ? 'border-emerald-400 dark:border-emerald-600 border-b-[3px] border-b-emerald-500 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/55 text-emerald-700 dark:text-emerald-300 font-black'
                        : 'border-transparent text-zinc-500 dark:text-zinc-400 font-extrabold hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Question Error Report & Suggestion Modal */}
        {reportingQuestion && (
          <Suspense fallback={null}>
            <ReportQuestionModal
              question={reportingQuestion}
              authUser={authUser}
              onClose={() => setReportingQuestion(null)}
              onRequestSignIn={() => {
                setAuthFormError(null);
                setAuthOfferNewTab(false);
                setShowAuthModal(true);
              }}
              onSubmitReport={handleSubmitQuestionReport}
            />
          </Suspense>
        )}

        {/* Admin Live Question Editor Modal */}
        {editingQuestionTarget && (
          <Suspense fallback={null}>
            <AdminQuestionEditorModal
              question={editingQuestionTarget.question}
              report={editingQuestionTarget.report ?? null}
              authUser={authUser}
              onRefreshAuthUser={handleRefreshAuthUser}
              onClose={() => setEditingQuestionTarget(null)}
              onSaveOverride={handleSaveQuestionOverride}
              onRevertOverride={handleRevertQuestionOverride}
            />
          </Suspense>
        )}

        {/* Offline Mode Indicator */}
        <OfflineIndicator />

        {/* First-Time Daily Goal Hit Non-Blocking Top Celebration Banner */}
        <AnimatePresence>
          {dailyGoalBanner && (
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="fixed top-16 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
            >
              <div className="relative px-4 py-3 rounded-2xl border-2 border-b-[4px] border-emerald-400 border-b-emerald-600 bg-white dark:bg-[#141716] shadow-xl flex items-center gap-3 overflow-visible">
                <ConfettiBurst active count={18} />
                <div className="w-8 h-8 rounded-xl bg-emerald-500 border-b-2 border-emerald-700 text-white flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="pr-1">
                  <p className="text-xs font-black text-zinc-800 dark:text-zinc-50 whitespace-nowrap">
                    Daily Goal Hit!
                  </p>
                  <p className="text-[11px] font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {dailyGoalBanner.goal} NCERT Qs completed today
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDailyGoalBanner(null)}
                  aria-label="Dismiss goal celebration"
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Toast Banner with Slide & Progress Drain */}
        <AnimatePresence mode="wait">
          {toastMessage && (
            <motion.div
              key={toastMessage}
              initial={{ opacity: 0, x: 24, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.98 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className={`fixed right-5 z-50 px-4 py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-xs font-extrabold text-zinc-800 dark:text-zinc-100 shadow-lg overflow-hidden ${
                activeView === 'practice'
                  ? 'bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))]'
                  : 'bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-5'
              }`}
            >
              <span>{toastMessage}</span>
              <span className="animate-toast-drain absolute left-0 right-0 bottom-0 h-[3px] bg-emerald-500 dark:bg-emerald-400" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* In-App Sign-In / Sign-Up Modal (Email + Password & Google) */}
        <AnimatePresence>
          {showAuthModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
              onClick={() => !authBusy && setShowAuthModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-sm rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-6 space-y-4 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[17px] font-black tracking-tight text-zinc-800 dark:text-zinc-50">
                      {authModalMode === 'signup' ? 'Create cloud sync account' : 'Sign in to Know Your NCERT'}
                    </h2>
                    <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Sync your NEET progress, bookmarks &amp; mistakes across devices
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAuthModal(false)}
                    className="p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                {authFormError && (
                  <div className="p-3 rounded-2xl border-2 border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 text-xs font-bold text-amber-800 dark:text-amber-300 leading-relaxed space-y-2">
                    <p>{authFormError}</p>
                    {authOfferNewTab && typeof window !== 'undefined' && (
                      <a
                        href={window.location.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 border-b-[3px] border-amber-700 text-white hover:bg-amber-400 text-[11px] font-black uppercase tracking-wide transition-colors"
                      >
                        <span>Open in full browser tab</span>
                      </a>
                    )}
                  </div>
                )}

                <form onSubmit={handleEmailAuth} className="space-y-3">
                  {authModalMode === 'signup' && (
                    <div>
                      <label className="block text-xs font-extrabold text-zinc-700 dark:text-zinc-300 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Sahil"
                        className="w-full px-3.5 py-2.5 text-xs font-bold rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-700 dark:text-zinc-300 mb-1">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full px-3.5 py-2.5 text-xs font-bold rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-extrabold text-zinc-700 dark:text-zinc-300">
                        Password
                      </label>
                      {authModalMode === 'signin' && (
                        <button
                          type="button"
                          onClick={handlePasswordReset}
                          className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full px-3.5 py-2.5 text-xs font-bold rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-[4px] border-b-emerald-700 text-white text-xs font-black uppercase tracking-wide active:translate-y-[2px] active:border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {authBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{authModalMode === 'signup' ? 'Create Account & Sync' : 'Sign In with Email'}</span>
                  </button>
                </form>

                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400 pt-1">
                  <span>
                    {authModalMode === 'signup' ? 'Already have an account?' : 'New here?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthFormError(null);
                      setAuthOfferNewTab(false);
                      setAuthModalMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                    }}
                    className="font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {authModalMode === 'signup' ? 'Sign in instead' : 'Create free account'}
                  </button>
                </div>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-zinc-100 dark:border-zinc-800" />
                  </div>
                  <div className="relative flex justify-center text-[11px] font-extrabold uppercase">
                    <span className="px-2.5 bg-white dark:bg-[#14151D] text-zinc-400">or</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authBusy}
                  className="w-full py-2.5 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] hover:border-emerald-400 text-xs font-extrabold text-zinc-800 dark:text-zinc-100 active:translate-y-[2px] active:border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {authBusy ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
                  )}
                  <span>{authBusy ? 'Connecting to Google...' : 'Continue with Google'}</span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* In-App Reset Confirmation Modal */}
        <AnimatePresence>
          {showResetModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-sm rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-6 space-y-4 shadow-2xl"
              >
                <h2 className="text-[17px] font-black tracking-tight text-zinc-800 dark:text-zinc-50">
                  Reset all study progress?
                </h2>
                <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {authUser
                    ? 'This will clear your synced attempts, performance trends, bookmarks, personal notes, and mistake notebook across all devices for this account. Export a JSON backup first if you want to keep your history.'
                    : 'This will clear your attempted answers, performance trends, bookmarks, personal notes, and mistake notebook from this browser. Export a JSON backup first if you want to keep your history.'}
                </p>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => setShowResetModal(false)}
                    className="px-4 py-2 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 active:translate-y-[1px] active:border-b-2 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmReset}
                    className="px-4 py-2 text-xs font-black uppercase tracking-wide rounded-2xl border-2 border-red-600 border-b-[4px] border-b-red-700 bg-red-500 text-white hover:bg-red-400 active:translate-y-[2px] active:border-b-2 cursor-pointer"
                  >
                    Reset Progress
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global NCERT Search Modal (Ctrl+K) */}
        {showGlobalSearch && (
          <Suspense fallback={null}>
            <GlobalSearchModal
              isOpen={showGlobalSearch}
              progress={progress}
              overrideVersion={overrideVersion}
              onClose={() => setShowGlobalSearch(false)}
              onSelectChapter={startChapterPractice}
              onSelectFlashcard={(cardId) => {
                setRevisionTab('flashcards');
                setRevisionInitialCardId(cardId);
                navigateTo('revision');
              }}
              onSelectShortNote={(noteTitle) => {
                setShortNotesInitialQuery(noteTitle);
                navigateTo('notes');
              }}
            />
          </Suspense>
        )}

        {/* 20-Second NEET Goal Onboarding Modal */}
        {showOnboardingModal && (
          <Suspense fallback={null}>
            <OnboardingGoalModal
              isOpen={showOnboardingModal}
              initialProfile={neetProfile}
              currentDailyGoal={progress.dailyGoal ?? 50}
              onSave={(profile, newDailyGoal) => {
                setNeetProfile(profile);
                saveNeetGoalProfile(profile);
                handleUpdateDailyGoal(newDailyGoal);
                setShowOnboardingModal(false);
                setToastMessage(
                  `NEET ${profile.targetYear} goal (${profile.targetScore}+ · ${newDailyGoal} Qs/day) saved!`
                );
              }}
              onDismiss={() => {
                const next = { ...neetProfile, dismissed: true };
                setNeetProfile(next);
                saveNeetGoalProfile(next);
                setShowOnboardingModal(false);
              }}
            />
          </Suspense>
        )}

        {/* 1-Tap Shareable NEET Streak & Accuracy Card Modal */}
        {showShareCardModal && (
          <Suspense fallback={null}>
            <ShareProgressCardModal
              isOpen={showShareCardModal}
              studentName={authUser?.displayName || 'NEET Aspirant'}
              streak={shareCardMetrics.streak}
              todayAttempted={shareCardMetrics.todayAttempted}
              dailyGoal={progress.dailyGoal ?? 50}
              totalAttempted={shareCardMetrics.totalAttempted}
              totalQuestions={totalQuestionsCount}
              accuracy={shareCardMetrics.accuracy}
              projectedScore={shareCardMetrics.projectedScore}
              profile={neetProfile}
              onClose={() => setShowShareCardModal(false)}
              onNotify={(msg) => setToastMessage(msg)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
