import React, { Suspense, lazy, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Capacitor, SocialLogin } from './utils/capacitorBridge';
import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  BarChart3,
  Bookmark,
  BookOpen,
  BookOpenText,
  CloudOff,
  Download,
  FileCheck2,
  FileText,
  FlaskConical,
  Gauge,
  LayoutDashboard,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  Moon,
  NotebookPen,
  PlusCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Sun,
  Target,
  Trophy,
  Upload,
  Users,
  Layers,
  X,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  CHAPTERS,
  QUESTION_BY_ID,
  applyCustomQuestions,
  applyQuestionOverrides,
  getActiveCustomQuestions,
  getActiveQuestionOverrides,
  isCustomQuestion,
} from './data';
import {
  auth,
  firebaseOAuthClientId,
  googleProvider,
  isFirestoreWriteQuotaExhausted,
  isQuotaExceededError,
  isTransientNetworkError,
} from './firebase';
import {
  AiMistakeNote,
  AiUsageLogRecord,
  CustomQuestionRecord,
  FlashcardStatus,
  MistakeEntry,
  MistakeStatus,
  Question,
  QuestionOverride,
  QuestionReport,
  QuestionReportStatus,
  QuestionWhiteboard,
  SectionType,
  StudySession,
  SubjectId,
  UserProgressState,
  UserSignupRecord,
} from './types/ncert';
import {
  RecordAiUsageLogInput,
  SaveCustomQuestionInput,
  SaveQuestionOverrideInput,
  SubmitQuestionReportInput,
  clearProfileReadyCache,
  deleteAiMistakeNoteInCloud,
  deleteAiUsageLogByAdmin,
  deleteCustomQuestionInCloud,
  deleteMistakeInCloud,
  deleteQuestionOverrideInCloud,
  deleteQuestionReportByAdmin,
  ensureAdminRecordInCloud,
  ensureProfileReady,
  ensureUserProfile,
  ensureUserSignupRegistered,
  fetchAdminAiUsageLogs,
  fetchAdminUserSignups,
  flushPendingCloudBuffers,
  hasAnyProgress,
  hasPendingCloudBuffers,
  incrementDailyActivityInCloud,
  isAdminUser,
  mergeProgressToCloud,
  queueDailyActivityDelta,
  queueUserCheckpoint,
  recordAiUsageLogInCloud,
  refreshAdminVerificationIfNeeded,
  resetCloudProgress,
  saveAiMistakeNoteInCloud,
  saveCustomQuestionInCloud,
  saveQuestionOverrideInCloud,
  saveSessionInCloud,
  submitQuestionReportInCloud,
  subscribeToAdminAiUsageLogs,
  subscribeToAdminQuestionReports,
  subscribeToAdminUserSignups,
  subscribeToCustomQuestions,
  subscribeToQuestionOverrides,
  subscribeToUserProgress,
  syncBookmarkInCloud,
  syncUserSignupDirectoryRecord,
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
  waitForPendingSignupRegistrations,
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
  loadProgress,
  loadResumeCursors,
  loadTheme,
  loadUserBackup,
  makeResumeCursorKey,
  removeResumeCursor,
  sanitizeWhiteboards,
  saveProgress,
  saveTheme,
  saveUserBackup,
} from './utils/storage';
import { clearDailyChallengeResults } from './utils/dailyChallenge';
import { clearSpeedAnalytics } from './utils/speedAnalytics';
import { clearStudyPathStore } from './utils/studyPath';
import { DashboardView } from './components/DashboardView';
import { ChaptersView } from './components/ChaptersView';
import type { CustomMockLaunchPayload } from './components/MockTestBuilderView';
import {
  PracticeSessionConfig,
  PracticeSessionView,
} from './components/PracticeSessionView';
import { CURATED_NCERT_FLASHCARDS } from './data/flashcards';

const MockTestBuilderView = lazy(() =>
  import('./components/MockTestBuilderView').then((m) => ({ default: m.MockTestBuilderView })),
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
import { AdminQuestionEditorModal } from './components/AdminQuestionEditorModal';
import { ReportQuestionModal } from './components/ReportQuestionModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { OnboardingGoalModal } from './components/OnboardingGoalModal';
import { ShareProgressCardModal } from './components/ShareProgressCardModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  ConfettiBurst,
  MOTION_EASE,
  SyncCheckIcon,
  ViewLoadingSkeleton,
} from './components/MotionPrimitives';
import {
  getDailyTenTrapQuestions,
  saveTodayDailyChallengeResult,
} from './utils/dailyChallenge';
import {
  NeetGoalProfile,
  loadNeetGoalProfile,
  saveNeetGoalProfile,
} from './utils/onboardingStorage';
import { startOrganicLabIntroMusic } from './utils/organicLabAudio';

type AppView =
  | 'dashboard'
  | 'analysis'
  | 'chapters'
  | 'study-path'
  | 'linewise'
  | 'organic-lab'
  | 'notes'
  | 'revision'
  | 'pyq'
  | 'builder'
  | 'mistakes'
  | 'ai-notes'
  | 'my-notes'
  | 'bookmarks'
  | 'admin-add-questions'
  | 'admin-users'
  | 'admin-reports'
  | 'admin-api'
  | 'practice';
type SyncState = 'local' | 'connecting' | 'syncing' | 'synced' | 'offline' | 'error';

export default function App() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const progressRef = useRef<UserProgressState>(progress);
  progressRef.current = progress;

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [syncState, setSyncState] = useState<SyncState>('local');
  const [cloudSyncUnavailable, setCloudSyncUnavailable] = useState(false);
  const [cloudBannerDismissed, setCloudBannerDismissed] = useState(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());
  const initialShortcutView = useMemo<Exclude<AppView, 'practice'>>(() => {
    if (typeof window === 'undefined') return 'dashboard';
    const param = new URLSearchParams(window.location.search).get('view');
    if (
      param === 'analysis' ||
      param === 'chapters' ||
      param === 'study-path' ||
      param === 'linewise' ||
      param === 'organic-lab' ||
      param === 'notes' ||
      param === 'revision' ||
      param === 'pyq' ||
      param === 'builder' ||
      param === 'mistakes' ||
      param === 'ai-notes' ||
      param === 'my-notes' ||
      param === 'bookmarks' ||
      param === 'admin-add-questions' ||
      param === 'admin-reports' ||
      param === 'admin-users' ||
      param === 'admin-api' ||
      param === 'dashboard'
    ) {
      return param;
    }
    return 'dashboard';
  }, []);
  const [activeView, setActiveView] = useState<AppView>(initialShortcutView);
  const [previousView, setPreviousView] =
    useState<Exclude<AppView, 'practice'>>(initialShortcutView);
  const [organicLabIntroNonce, setOrganicLabIntroNonce] = useState(1);
  const [revisionTab, setRevisionTab] = useState<'flashcards' | 'blitz'>('flashcards');
  const [revisionInitialCardId, setRevisionInitialCardId] = useState<string | null>(null);
  const [shortNotesInitialQuery, setShortNotesInitialQuery] = useState<string>('');
  const [chaptersInitialSubject, setChaptersInitialSubject] = useState<'all' | SubjectId | undefined>(undefined);
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);
  const [sessionConfig, setSessionConfig] = useState<PracticeSessionConfig | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [neetProfile, setNeetProfile] = useState<NeetGoalProfile>(() => loadNeetGoalProfile());
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showShareCardModal, setShowShareCardModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authFormError, setAuthFormError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [dailyGoalBanner, setDailyGoalBanner] = useState<{ goal: number } | null>(
    null
  );
  const [reportingQuestion, setReportingQuestion] = useState<Question | null>(null);
  const [adminReports, setAdminReports] = useState<QuestionReport[]>([]);
  const [adminUsers, setAdminUsers] = useState<UserSignupRecord[]>([]);
  const [adminAiUsageLogs, setAdminAiUsageLogs] = useState<AiUsageLogRecord[]>([]);
  const [customQuestions, setCustomQuestions] = useState<CustomQuestionRecord[]>(() =>
    getActiveCustomQuestions()
  );
  const [overrideVersion, setOverrideVersion] = useState(0);
  const [editingQuestionTarget, setEditingQuestionTarget] = useState<{
    question: Question;
    report?: QuestionReport | null;
  } | null>(null);

  // Clean shortcut ?view= parameter after applying initial route
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.has('view')) {
      url.searchParams.delete('view');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const noteTimersRef = useRef<Record<string, number>>({});
  const whiteboardTimersRef = useRef<Record<string, number>>({});
  const cloudSubscribedRef = useRef(false);
  const inFlightWritesRef = useRef(0);
  const deferredCloudStateRef = useRef<UserProgressState | null>(null);
  const autoRetryCountRef = useRef(0);
  const nativeSocialInitRef = useRef(false);
  const [syncRetryNonce, setSyncRetryNonce] = useState(0);
  const [resumeCursorVersion, setResumeCursorVersion] = useState(0);

  const resumeScopeKey = authUser ? authUser.uid : 'guest';
  const resumeCursors = useMemo(
    () => loadResumeCursors(resumeScopeKey),
    // Re-read local cursors whenever scope, visit version, or checkpoint updates
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resumeScopeKey, resumeCursorVersion, progress.lastVisitedQuestionId]
  );

  const flushDeferredCloudStateIfIdle = useCallback(() => {
    if (
      inFlightWritesRef.current === 0 &&
      !hasPendingCloudBuffers() &&
      deferredCloudStateRef.current
    ) {
      const latest = deferredCloudStateRef.current;
      deferredCloudStateRef.current = null;
      progressRef.current = latest;
      setProgress(latest);
    }
  }, []);
  const handleSyncFailure = useCallback((err: unknown) => {
    const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
    if (isQuotaExceededError(err)) {
      console.warn('[Cloud Sync] Firestore quota reached:', err);
      setSyncState('error');
      setToastMessage('Sync thodi der ke liye ruka hai. Aapka data is device par safe hai.');
    } else if (isTransientNetworkError(err)) {
      setSyncState('offline');
    } else if (
      msg.includes('permission-denied') ||
      msg.includes('missing or insufficient permissions')
    ) {
      console.warn('[Cloud Sync] Firestore permission denied; continuing in local mode:', err);
      setSyncState('local');
      setCloudSyncUnavailable(true);
    } else {
      // Keep active study session uninterrupted on unexpected transient sync glitches
      console.warn('[Cloud Sync] Unexpected sync glitch; continuing in offline/local mode:', err);
      setSyncState('offline');
      setToastMessage('Cloud sync paused briefly. Your local answers are safe.');
    }
  }, []);

  // Sync dark/light class on <html> and PWA status-bar theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0A0A0B' : '#FAFAFA');
    }
    saveTheme(theme);
  }, [theme]);

  // Circular View Transitions API theme toggle anchored to the button click point
  const handleToggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready?: Promise<unknown>;
          finished?: Promise<unknown>;
          updateCallbackDone?: Promise<unknown>;
        };
      };

      if (
        !prefersReduced &&
        document.visibilityState === 'visible' &&
        typeof docWithTransition.startViewTransition === 'function'
      ) {
        let x = window.innerWidth / 2;
        let y = 28;
        if (e) {
          const rect = e.currentTarget.getBoundingClientRect();
          x = e.clientX || rect.left + rect.width / 2;
          y = e.clientY || rect.top + rect.height / 2;
        }
        document.documentElement.style.setProperty('--theme-reveal-x', `${x}px`);
        document.documentElement.style.setProperty('--theme-reveal-y', `${y}px`);
        try {
          const transition = docWithTransition.startViewTransition(() => {
            document.documentElement.classList.toggle('dark', nextTheme === 'dark');
            setTheme(nextTheme);
          });
          // Safely silence expected browser aborts (e.g. viewport resize / mobile address bar shift)
          transition?.ready?.catch(() => undefined);
          transition?.finished?.catch(() => undefined);
          transition?.updateCallbackDone?.catch(() => undefined);
        } catch {
          document.documentElement.classList.toggle('dark', nextTheme === 'dark');
          setTheme(nextTheme);
        }
      } else {
        setTheme(nextTheme);
      }
    },
    [theme]
  );

  // Trigger non-blocking Daily Goal celebration banner once per calendar day
  const triggerDailyGoalCelebrationIfFirst = useCallback(
    (todayKey: string, prevAttempted: number, nextAttempted: number, goal: number) => {
      if (prevAttempted >= goal || nextAttempted < goal) return;
      try {
        const storageKey = 'knowyourncert_goal_celebrated_date';
        if (window.localStorage.getItem(storageKey) === todayKey) return;
        window.localStorage.setItem(storageKey, todayKey);
      } catch {
        // ignore storage errors
      }
      setDailyGoalBanner({ goal });
    },
    []
  );

  // Auto-dismiss Daily Goal Hit banner cleanly after 4.5s
  useEffect(() => {
    if (!dailyGoalBanner) return;
    const t = window.setTimeout(() => setDailyGoalBanner(null), 4500);
    return () => window.clearTimeout(t);
  }, [dailyGoalBanner]);

  // Debounced local persistence so rapid option clicks / navigation never block the UI thread with synchronous JSON.stringify
  const pendingLocalPersistRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!authReady) return;
    const persistNow = () => {
      if (!authUser) {
        saveProgress(progressRef.current);
      } else if (
        syncState === 'local' ||
        syncState === 'offline' ||
        syncState === 'syncing' ||
        syncState === 'error' ||
        hasPendingCloudBuffers()
      ) {
        saveUserBackup(authUser.uid, progressRef.current);
      }
    };
    pendingLocalPersistRef.current = persistNow;
    const timer = window.setTimeout(() => {
      pendingLocalPersistRef.current = null;
      persistNow();
    }, 450);
    return () => {
      window.clearTimeout(timer);
    };
  }, [progress, authUser, authReady, syncState]);

  useEffect(() => {
    const flushPendingPersist = () => {
      if (pendingLocalPersistRef.current) {
        const fn = pendingLocalPersistRef.current;
        pendingLocalPersistRef.current = null;
        fn();
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushPendingPersist();
      }
    };
    window.addEventListener('pagehide', flushPendingPersist);
    window.addEventListener('beforeunload', flushPendingPersist);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      flushPendingPersist();
      window.removeEventListener('pagehide', flushPendingPersist);
      window.removeEventListener('beforeunload', flushPendingPersist);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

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

  // Android hardware back button & browser history back navigation handler
  const prevHistoryDepthRef = useRef(0);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isModalOpen =
      showAuthModal ||
      showResetModal ||
      mobileMenuOpen ||
      showGlobalSearch ||
      Boolean(reportingQuestion) ||
      Boolean(editingQuestionTarget);
    const depth = (activeView !== 'dashboard' ? 1 : 0) + (isModalOpen ? 1 : 0);
    if (depth > prevHistoryDepthRef.current) {
      window.history.pushState({ knowYourNcertGuard: true }, '');
    }
    prevHistoryDepthRef.current = depth;
  }, [
    activeView,
    showAuthModal,
    showResetModal,
    mobileMenuOpen,
    showGlobalSearch,
    reportingQuestion,
    editingQuestionTarget,
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      if (editingQuestionTarget) {
        setEditingQuestionTarget(null);
        return;
      }
      if (reportingQuestion) {
        setReportingQuestion(null);
        return;
      }
      if (showGlobalSearch) {
        setShowGlobalSearch(false);
        return;
      }
      if (showAuthModal) {
        setShowAuthModal(false);
        return;
      }
      if (showResetModal) {
        setShowResetModal(false);
        return;
      }
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if (activeView === 'practice') {
        setActiveView(previousView);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (activeView !== 'dashboard') {
        setActiveView('dashboard');
        setPreviousView('dashboard');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [
    activeView,
    previousView,
    showAuthModal,
    showResetModal,
    mobileMenuOpen,
    showGlobalSearch,
    reportingQuestion,
    editingQuestionTarget,
  ]);

  // Clear pending debounced note timers & flush cloud buffers on page hide/unmount
  useEffect(() => {
    const onVisibilityOrHide = () => {
      if (document.visibilityState === 'hidden') {
        void flushPendingCloudBuffers();
      }
    };
    const onPageHide = () => {
      void flushPendingCloudBuffers();
    };
    document.addEventListener('visibilitychange', onVisibilityOrHide);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityOrHide);
      window.removeEventListener('pagehide', onPageHide);
      for (const timer of Object.values(noteTimersRef.current)) {
        window.clearTimeout(timer);
      }
      for (const timer of Object.values(whiteboardTimersRef.current)) {
        window.clearTimeout(timer);
      }
      void flushPendingCloudBuffers();
    };
  }, []);

  // Auto-dismiss subtle toast message
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Retry cloud sync automatically when browser regains network connectivity or after a transient timeout
  useEffect(() => {
    const onOnline = () => {
      autoRetryCountRef.current = 0;
      if (authUser && !cloudSubscribedRef.current) {
        setSyncRetryNonce((n) => n + 1);
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [authUser]);

  useEffect(() => {
    if (!authUser || syncState !== 'offline' || cloudSubscribedRef.current) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const delays = [6000, 12000, 20000, 30000];
    if (autoRetryCountRef.current >= delays.length) return;

    const delayMs = delays[autoRetryCountRef.current];
    const timer = window.setTimeout(() => {
      autoRetryCountRef.current += 1;
      setSyncRetryNonce((n) => n + 1);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [authUser, syncState, syncRetryNonce]);

  // Firebase Auth listener
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);

      if (!user) {
        clearProfileReadyCache();
        cloudSubscribedRef.current = false;
        deferredCloudStateRef.current = null;
        inFlightWritesRef.current = 0;
        setSyncState('local');
        setCloudSyncUnavailable(false);
        setCloudBannerDismissed(false);
        const guestState = loadProgress();
        progressRef.current = guestState;
        setProgress(guestState);
      } else if (!hasAnyProgress(progressRef.current)) {
        const localUserBackup = loadUserBackup(user.uid);
        if (hasAnyProgress(localUserBackup)) {
          progressRef.current = localUserBackup;
          setProgress(localUserBackup);
        }
      }
    });

    return () => unsubAuth();
  }, []);

  // Real-time Firestore Cross-Device Sync tied to signed-in user
  useEffect(() => {
    if (!authUser) return;
    let unsubscribeCloud: (() => void) | null = null;
    let cancelled = false;
    cloudSubscribedRef.current = false;

    const bootstrapSync = async () => {
      setSyncState('connecting');

      try {
        await ensureProfileReady(authUser);
        if (cancelled) return;
        // Guarantee /userSignups/{uid} is registered even on returning Email/Password logins or after reconnect
        void ensureUserSignupRegistered(authUser).catch((err) => {
          console.error('Could not register user signup record:', err);
        });

        // Merge any pre-sign-in local guest progress or offline user backup seamlessly into the user's cloud account
        const localGuest = loadProgress();
        if (hasAnyProgress(localGuest)) {
          setSyncState('syncing');
          await mergeProgressToCloud(authUser, localGuest);
          if (cancelled) return;
          saveProgress(EMPTY_PROGRESS);
          clearLegacyRevisionState();
          setToastMessage('Local progress merged and synced to your account.');
        }

        const offlineUserBackup = loadUserBackup(authUser.uid);
        if (hasAnyProgress(offlineUserBackup)) {
          setSyncState('syncing');
          await mergeProgressToCloud(authUser, offlineUserBackup);
          if (cancelled) return;
          clearUserBackup(authUser.uid);
        }

        // Subscribe live across all subcollections for instant cross-device updates
        unsubscribeCloud = subscribeToUserProgress(
          authUser.uid,
          (cloudState) => {
            if (cancelled) return;
            cloudSubscribedRef.current = true;
            // During rapid speed-drilling bursts, defer applying intermediate echoes until local writes settle
            if (inFlightWritesRef.current > 0 || hasPendingCloudBuffers()) {
              deferredCloudStateRef.current = cloudState;
              return;
            }
            deferredCloudStateRef.current = null;
            autoRetryCountRef.current = 0;
            clearUserBackup(authUser.uid);
            progressRef.current = cloudState;
            setProgress(cloudState);
            setSyncState('synced');
            setCloudSyncUnavailable(false);
          },
          (err) => {
            if (cancelled) return;
            handleSyncFailure(err);
          }
        );
      } catch (err) {
        if (cancelled) return;
        handleSyncFailure(err);
      }
    };

    void bootstrapSync();

    return () => {
      cancelled = true;
      cloudSubscribedRef.current = false;
      if (unsubscribeCloud) unsubscribeCloud();
    };
  }, [authUser, syncRetryNonce, handleSyncFailure]);

  // Reconciles local & cloud student attempts/mistakes when a live override changes a question's answer key
  const reconcileAttemptsWithOverrides = useCallback(
    (overridesMap: Record<string, QuestionOverride>) => {
      const prev = progressRef.current;
      let changed = false;
      const nextAttempts = { ...prev.attempts };
      const nextMistakes = { ...prev.mistakes };
      const updatedAttemptIds: string[] = [];
      const removedMistakeIds: string[] = [];

      for (const qId of Object.keys(overridesMap)) {
        const liveQ = QUESTION_BY_ID[qId];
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

  // Real-time Admin Question Reports, User Sign-Ups & AI API Usage Logs listeners (exclusively active for admin sahilmahmood109@gmail.com)
  useEffect(() => {
    if (!authUser || !isAdminUser(authUser)) {
      setAdminReports([]);
      setAdminUsers([]);
      setAdminAiUsageLogs([]);
      return;
    }
    if (!authUser.emailVerified) {
      setAdminReports([]);
      setAdminUsers([]);
      setAdminAiUsageLogs([]);
      void refreshAdminVerificationIfNeeded(authUser).then((verified) => {
        if (verified && auth.currentUser) {
          setAuthUser(auth.currentUser);
          setSyncRetryNonce((n) => n + 1);
        }
      });
      return;
    }

    void ensureAdminRecordInCloud(authUser).catch(() => undefined);

    const unsubReports = subscribeToAdminQuestionReports(
      authUser,
      (list) => {
        setAdminReports(list);
      },
      (err) => {
        handleSyncFailure(err);
      }
    );

    const unsubUsers = subscribeToAdminUserSignups(
      authUser,
      (list) => {
        setAdminUsers(list);
      },
      (err) => {
        handleSyncFailure(err);
      }
    );

    const unsubAiLogs = subscribeToAdminAiUsageLogs(
      authUser,
      (list) => {
        setAdminAiUsageLogs(list);
      },
      (err) => {
        handleSyncFailure(err);
      }
    );

    return () => {
      unsubReports();
      unsubUsers();
      unsubAiLogs();
    };
  }, [authUser, authUser?.emailVerified, syncRetryNonce, handleSyncFailure]);

  // Pull fresh /userSignups directly from Firestore whenever the verified admin opens Admin Users
  useEffect(() => {
    if (
      activeView !== 'admin-users' ||
      !authUser ||
      !isAdminUser(authUser) ||
      !authUser.emailVerified
    ) {
      return;
    }
    let cancelled = false;
    void fetchAdminUserSignups(authUser)
      .then((latest) => {
        if (!cancelled) {
          setAdminUsers(latest);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          handleSyncFailure(err);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeView, authUser, authUser?.emailVerified, handleSyncFailure]);

  // Real-time Question Overrides listener (syncs admin's live question corrections to ALL devices, including guest & signed-in students)
  useEffect(() => {
    const unsubOverrides = subscribeToQuestionOverrides(
      (overridesMap) => {
        applyQuestionOverrides(overridesMap);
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
        applyCustomQuestions(records);
        setCustomQuestions(records);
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

  const runCloudWrite = useCallback(
    async (task: (user: User) => Promise<void>) => {
      if (!authUser || isFirestoreWriteQuotaExhausted()) return;
      inFlightWritesRef.current += 1;
      setSyncState('syncing');
      try {
        // Guarantee /users/{uid} exists on Firestore before any subcollection read/write
        await ensureProfileReady(authUser);
        await task(authUser);
        if (inFlightWritesRef.current <= 1 && !hasPendingCloudBuffers()) {
          setSyncState('synced');
          setCloudSyncUnavailable(false);
        }
        if (!cloudSubscribedRef.current) {
          setSyncRetryNonce((n) => n + 1);
        }
      } catch (err) {
        handleSyncFailure(err);
      } finally {
        inFlightWritesRef.current = Math.max(0, inFlightWritesRef.current - 1);
        flushDeferredCloudStateIfIdle();
      }
    },
    [authUser, handleSyncFailure, flushDeferredCloudStateIfIdle]
  );

  const handleSignIn = async () => {
    setAuthBusy(true);
    try {
      let signedInUser: User | null = null;
      if (Capacitor.isNativePlatform()) {
        if (!nativeSocialInitRef.current) {
          await SocialLogin.initialize({
            google: {
              webClientId: firebaseOAuthClientId,
              mode: 'online',
              skipAuthOnlyAuthorizationAfterSignIn: true,
            },
          });
          nativeSocialInitRef.current = true;
        }
        const res = await SocialLogin.login({
          provider: 'google',
          options: {
            style: 'standard',
          },
        });
        const idToken =
          res.result.responseType === 'online' ? res.result.idToken : null;
        if (!idToken) {
          throw new Error('Missing Google ID token from native sign-in.');
        }
        const credential = GoogleAuthProvider.credential(idToken);
        const cred = await signInWithCredential(auth, credential);
        signedInUser = cred.user;
      } else {
        const cred = await signInWithPopup(auth, googleProvider);
        signedInUser = cred.user;
      }
      if (signedInUser) {
        await syncUserSignupDirectoryRecord(signedInUser, {
          providerHint: 'google',
        }).catch((err) => {
          console.error('Google signup directory sync failed:', err);
        });
      }
      setShowAuthModal(false);
      setAuthFormError(null);
      setToastMessage('Signed in — cloud sync is active.');
    } catch (err) {
      const code = String((err as { code?: string })?.code ?? '');
      const message = String(err instanceof Error ? err.message : err).toLowerCase();
      const wasCancelled =
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'USER_CANCELLED' ||
        message.includes('cancel');
      if (!wasCancelled) {
        if (Capacitor.isNativePlatform()) {
          setShowAuthModal(true);
          setAuthFormError(
            'Native Google Sign-In is restricted on Starter Tier projects. Sign in with your email & password below to sync across devices!'
          );
        } else {
          setToastMessage('Sign-in could not be completed. Please allow popups and try again.');
        }
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = authEmail.trim();
    const trimmedName = authName.trim();
    if (!trimmedEmail || !authPassword) {
      setAuthFormError('Please enter both your email and password.');
      return;
    }
    if (authPassword.length < 6) {
      setAuthFormError('Password must be at least 6 characters.');
      return;
    }
    setAuthBusy(true);
    setAuthFormError(null);
    try {
      if (authModalMode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, authPassword);
        if (trimmedName) {
          await updateProfile(cred.user, { displayName: trimmedName }).catch(() => undefined);
          await cred.user.reload().catch(() => undefined);
        }
        if (typeof auth.authStateReady === 'function') {
          await auth.authStateReady().catch(() => undefined);
        }
        const activeUser = auth.currentUser ?? cred.user;
        await activeUser.getIdToken(true).catch(() => undefined);
        setAuthUser(activeUser);

        let registrationError: unknown = null;
        await syncUserSignupDirectoryRecord(activeUser, {
          providerHint: 'password',
          displayNameOverride: trimmedName || undefined,
        }).catch((err) => {
          registrationError = err;
          console.error('Email signup directory registration failed:', err);
        });
        await ensureUserProfile(activeUser, {
          providerHint: 'password',
          displayNameOverride: trimmedName || undefined,
        }).catch((err) => {
          console.error('Email signup profile sync failed:', err);
        });

        if (registrationError) {
          handleSyncFailure(registrationError);
        } else {
          setToastMessage('Account created — cloud sync is active.');
        }
      } else {
        const cred = await signInWithEmailAndPassword(auth, trimmedEmail, authPassword);
        if (typeof auth.authStateReady === 'function') {
          await auth.authStateReady().catch(() => undefined);
        }
        const activeUser = auth.currentUser ?? cred.user;
        await activeUser.getIdToken(true).catch(() => undefined);
        setAuthUser(activeUser);

        let registrationError: unknown = null;
        await syncUserSignupDirectoryRecord(activeUser, {
          providerHint: 'password',
        }).catch((err) => {
          registrationError = err;
          console.error('Email sign-in directory registration failed:', err);
        });
        await ensureUserProfile(activeUser, {
          providerHint: 'password',
        }).catch((err) => {
          console.error('Email sign-in profile sync failed:', err);
        });

        if (registrationError) {
          handleSyncFailure(registrationError);
        } else {
          setToastMessage('Signed in — cloud sync is active.');
        }
      }
      setShowAuthModal(false);
      setAuthPassword('');
      setAuthName('');
    } catch (err) {
      const code = String((err as { code?: string })?.code ?? '');
      if (code === 'auth/email-already-in-use') {
        setAuthFormError('This email already has an account. Switch to "Sign in" below.');
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthFormError('Incorrect email or password (or tap "Create account" if new).');
      } else if (code === 'auth/operation-not-allowed') {
        setAuthFormError(
          'Please enable Email/Password in Firebase Console → Authentication → Sign-in method → Add new provider → Email/Password.'
        );
      } else if (code === 'auth/invalid-email') {
        setAuthFormError('Please enter a valid email address.');
      } else {
        setAuthFormError(err instanceof Error ? err.message : 'Could not sign in right now.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordReset = async () => {
    const trimmedEmail = authEmail.trim();
    if (!trimmedEmail) {
      setAuthFormError('Enter your email address above first, then tap "Forgot password?".');
      return;
    }
    setAuthBusy(true);
    setAuthFormError(null);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setToastMessage(`Password reset link sent to ${trimmedEmail}.`);
    } catch {
      setAuthFormError('Could not send reset email. Check the email address and try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await Promise.all([
        flushPendingCloudBuffers(),
        waitForPendingSignupRegistrations(),
      ]);
      await signOut(auth);
      if (Capacitor.isNativePlatform()) {
        await SocialLogin.logout({ provider: 'google' }).catch(() => undefined);
      }
      setToastMessage('Signed out. Practicing in local mode.');
    } catch {
      setToastMessage('Could not sign out right now.');
    } finally {
      setAuthBusy(false);
    }
  };

  const activeMistakeCount = useMemo(
    () =>
      Object.values(progress.mistakes).filter((m) => m.status !== 'mastered').length,
    [progress.mistakes]
  );

  const notedQuestionCount = useMemo(() => {
    const ids = new Set<string>();
    for (const [id, text] of Object.entries(progress.notes)) {
      if (typeof text === 'string' && text.trim().length > 0 && QUESTION_BY_ID[id]) {
        ids.add(id);
      }
    }
    for (const [id, entry] of Object.entries(progress.mistakes)) {
      if (
        entry &&
        typeof entry.note === 'string' &&
        entry.note.trim().length > 0 &&
        QUESTION_BY_ID[id]
      ) {
        ids.add(id);
      }
    }
    if (progress.whiteboards) {
      for (const [id, wb] of Object.entries(progress.whiteboards)) {
        if (hasWhiteboardContent(wb) && QUESTION_BY_ID[id]) {
          ids.add(id);
        }
      }
    }
    return ids.size;
  }, [progress.notes, progress.mistakes, progress.whiteboards]);

  const unanalyzedMistakeCount = useMemo(() => {
    const analyzed = progress.aiAnalyzedMistakes ?? {};
    let count = 0;
    for (const entry of Object.values(progress.mistakes)) {
      if (entry.status === 'mastered') continue;
      if (!QUESTION_BY_ID[entry.questionId]) continue;
      const fp = getMistakeFingerprint(entry, progress.attempts[entry.questionId]);
      if (analyzed[entry.questionId] !== fp) {
        count += 1;
      }
    }
    return count;
  }, [progress.mistakes, progress.attempts, progress.aiAnalyzedMistakes]);

  const totalAttempted = useMemo(
    () => Object.keys(progress.attempts).length,
    [progress.attempts]
  );

  const navigateTo = useCallback((view: Exclude<AppView, 'practice'>) => {
    if (view === 'organic-lab') {
      startOrganicLabIntroMusic();
      setOrganicLabIntroNonce((n) => n + 1);
    }
    setActiveView(view);
    setPreviousView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleExitPractice = useCallback(() => {
    navigateTo(previousView);
  }, [navigateTo, previousView]);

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
      setActiveView('practice');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeView, resumeScopeKey]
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
      setActiveView('practice');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView]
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
      setActiveView('practice');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView]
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
      setActiveView('practice');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView]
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
      setActiveView('practice');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView]
  );

  const startDailyChallenge = useCallback(() => {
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
    setActiveView('practice');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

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
      const q = QUESTION_BY_ID[questionId];
      if (!q) return;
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
        if (noteTimersRef.current[questionId]) {
          window.clearTimeout(noteTimersRef.current[questionId]);
        }
        noteTimersRef.current[questionId] = window.setTimeout(() => {
          delete noteTimersRef.current[questionId];
          void runCloudWrite((user) =>
            upsertNoteInCloud(user.uid, questionId, clipped, hasMistake)
          );
        }, 1200);
      }
    },
    [authUser, runCloudWrite]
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
        if (whiteboardTimersRef.current[questionId]) {
          window.clearTimeout(whiteboardTimersRef.current[questionId]);
        }
        const payloadToSync = whiteboard && hasContent ? whiteboard : null;
        whiteboardTimersRef.current[questionId] = window.setTimeout(() => {
          delete whiteboardTimersRef.current[questionId];
          void runCloudWrite((user) =>
            upsertWhiteboardInCloud(user.uid, questionId, payloadToSync)
          );
        }, 700);
      }
    },
    [authUser, runCloudWrite]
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

  const handleRefreshAdminAiUsageLogs = useCallback(async () => {
    const activeUser = auth.currentUser ?? authUser;
    if (!activeUser || !isAdminUser(activeUser) || !activeUser.emailVerified) return;
    try {
      const latest = await fetchAdminAiUsageLogs(activeUser);
      setAdminAiUsageLogs(latest);
    } catch (err) {
      handleSyncFailure(err);
    }
  }, [authUser, handleSyncFailure]);

  const handleDeleteAdminAiUsageLog = useCallback(
    async (logId: string) => {
      try {
        await deleteAiUsageLogByAdmin(logId);
        setToastMessage('API usage log deleted.');
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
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
    URL.revokeObjectURL(url);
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

  const totalPyqCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.section === 'pyq').length,
    [overrideVersion]
  );

  const isAdmin = isAdminUser(authUser);
  const pendingAdminReportCount = useMemo(
    () => adminReports.filter((r) => r.status === 'pending').length,
    [adminReports]
  );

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

  const handleUpdateReportStatus = useCallback(
    async (reportId: string, status: QuestionReportStatus) => {
      try {
        await updateQuestionReportByAdmin(reportId, { status });
        setToastMessage(`Report marked as ${status}.`);
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
  );

  const handleUpdateReportAdminNote = useCallback(
    async (reportId: string, adminNote: string) => {
      try {
        await updateQuestionReportByAdmin(reportId, { adminNote });
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
  );

  const handleDeleteReport = useCallback(
    async (reportId: string) => {
      try {
        await deleteQuestionReportByAdmin(reportId);
        setToastMessage('Question report deleted.');
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
  );

  const handleRefreshAuthUser = useCallback(async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    setAuthUser(auth.currentUser);
    setSyncRetryNonce((n) => n + 1);
    if (auth.currentUser.emailVerified) {
      setToastMessage('Admin email verified! Loading admin directory...');
    } else {
      setToastMessage('Email not verified yet. Please click the link in your inbox first.');
    }
  }, []);

  const handleRefreshAdminUsers = useCallback(async () => {
    const activeUser = auth.currentUser ?? authUser;
    if (!activeUser || !isAdminUser(activeUser)) return;
    if (!activeUser.emailVerified) {
      await handleRefreshAuthUser();
      return;
    }
    try {
      const latest = await fetchAdminUserSignups(activeUser);
      setAdminUsers(latest);
      setSyncRetryNonce((n) => n + 1);
      setToastMessage(`Synced ${latest.length} registered user(s) from Firestore.`);
    } catch (err) {
      handleSyncFailure(err);
    }
  }, [authUser, handleRefreshAuthUser, handleSyncFailure]);

  const handleSaveCustomQuestion = useCallback(
    async (input: SaveCustomQuestionInput): Promise<CustomQuestionRecord> => {
      if (!authUser) {
        throw new Error('Please sign in as admin to add or update questions.');
      }
      const saved = await saveCustomQuestionInCloud(authUser, input);
      if (auth.currentUser && auth.currentUser.emailVerified && !authUser.emailVerified) {
        setAuthUser(auth.currentUser);
        setSyncRetryNonce((n) => n + 1);
      }
      const nextList = [
        saved,
        ...getActiveCustomQuestions().filter((q) => q.questionId !== saved.questionId),
      ].sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
      applyCustomQuestions(nextList);
      setCustomQuestions(nextList);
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
      await deleteCustomQuestionInCloud(authUser, questionId);
      const nextList = getActiveCustomQuestions().filter(
        (q) => q.questionId !== questionId
      );
      applyCustomQuestions(nextList);
      setCustomQuestions(nextList);
      setOverrideVersion((v) => v + 1);
      setToastMessage('Custom question deleted from live question bank.');
    },
    [authUser]
  );

  const handleSaveQuestionOverride = useCallback(
    async (input: SaveQuestionOverrideInput, linkedReportId?: string) => {
      if (!authUser) return;

      // If admin uses "Fix Live" on an admin-created custom question, update the custom question directly
      if (isCustomQuestion(input.questionId)) {
        const existing = getActiveCustomQuestions().find(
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
        ...getActiveQuestionOverrides(),
        [saved.questionId]: saved,
      };
      applyQuestionOverrides(nextOverrides);
      reconcileAttemptsWithOverrides(nextOverrides);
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
      await deleteQuestionOverrideInCloud(authUser, questionId);
      const next = { ...getActiveQuestionOverrides() };
      delete next[questionId];
      applyQuestionOverrides(next);
      setOverrideVersion((v) => v + 1);
      setToastMessage('Question reverted to its factory NCERT original.');
    },
    [authUser]
  );

  const handleQuickApplySuggestedOption = useCallback(
    async (report: QuestionReport) => {
      if (!authUser) return;
      const liveQ = QUESTION_BY_ID[report.questionId];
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

  const navGroups: {
    groupLabel: string;
    items: {
      id: Exclude<AppView, 'practice'>;
      label: string;
      icon: React.ReactNode;
      count?: number;
    }[];
  }[] = [
    {
      groupLabel: 'Study',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: <LayoutDashboard className="w-4 h-4" />,
        },
        {
          id: 'chapters',
          label: 'Chapters',
          icon: <BookOpen className="w-4 h-4" />,
          count: CHAPTERS.length,
        },
        {
          id: 'study-path',
          label: 'Study Path',
          icon: <Trophy className="w-4 h-4 text-amber-500" />,
        },
        {
          id: 'pyq',
          label: 'NEET PYQs',
          icon: <FileCheck2 className="w-4 h-4" />,
          count: totalPyqCount,
        },
        {
          id: 'builder',
          label: 'Mock Builder',
          icon: <SlidersHorizontal className="w-4 h-4" />,
        },
      ],
    },
    {
      groupLabel: 'Revise',
      items: [
        {
          id: 'organic-lab',
          label: 'Organic Lab',
          icon: <FlaskConical className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          count: 328,
        },
        {
          id: 'linewise',
          label: 'NCERT LineWise',
          icon: <BookOpenText className="w-4 h-4" />,
        },
        {
          id: 'revision',
          label: 'Flashcards',
          icon: <Layers className="w-4 h-4" />,
          count: CURATED_NCERT_FLASHCARDS.length,
        },
        {
          id: 'mistakes',
          label: 'Mistake Notebook',
          icon: <NotebookPen className="w-4 h-4" />,
          count: activeMistakeCount > 0 ? activeMistakeCount : undefined,
        },
      ],
    },
    {
      groupLabel: 'Notes & AI',
      items: [
        {
          id: 'notes',
          label: 'Short Notes',
          icon: <FileText className="w-4 h-4" />,
        },
        {
          id: 'ai-notes',
          label: 'AI Mistake Notes',
          icon: <Sparkles className="w-4 h-4" />,
          count: unanalyzedMistakeCount > 0 ? unanalyzedMistakeCount : undefined,
        },
        {
          id: 'my-notes',
          label: 'My Notes',
          icon: (
            <StickyNote
              className={`w-4 h-4 ${
                notedQuestionCount > 0 ? 'text-emerald-600 dark:text-[#39FF14]' : ''
              }`}
            />
          ),
          count: notedQuestionCount > 0 ? notedQuestionCount : undefined,
        },
        {
          id: 'bookmarks',
          label: 'Bookmarks',
          icon: <Bookmark className="w-4 h-4" />,
          count: progress.bookmarks.length > 0 ? progress.bookmarks.length : undefined,
        },
      ],
    },
    {
      groupLabel: 'Insights',
      items: [
        {
          id: 'analysis',
          label: 'Performance Analysis',
          icon: <BarChart3 className="w-4 h-4" />,
        },
      ],
    },
    ...(isAdmin
      ? [
          {
            groupLabel: 'Admin',
            items: [
              {
                id: 'admin-add-questions' as const,
                label: 'Add Questions',
                icon: <PlusCircle className="w-4 h-4 text-emerald-500" />,
                count: customQuestions.length > 0 ? customQuestions.length : undefined,
              },
              {
                id: 'admin-users' as const,
                label: 'Registered Users',
                icon: <Users className="w-4 h-4 text-emerald-500" />,
                count: adminUsers.length > 0 ? adminUsers.length : undefined,
              },
              {
                id: 'admin-reports' as const,
                label: 'Question Reports',
                icon: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
                count:
                  pendingAdminReportCount > 0
                    ? pendingAdminReportCount
                    : adminReports.length > 0
                    ? adminReports.length
                    : undefined,
              },
              {
                id: 'admin-api' as const,
                label: 'Gemini API Limits',
                icon: <Gauge className="w-4 h-4 text-emerald-500" />,
                count: adminAiUsageLogs.length > 0 ? adminAiUsageLogs.length : undefined,
              },
            ],
          },
        ]
      : []),
  ];

  const mobileBottomTabs: {
    id: Exclude<AppView, 'practice'>;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'chapters', label: 'Chapters', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'linewise', label: 'LineWise', icon: <BookOpenText className="w-4 h-4" /> },
    { id: 'pyq', label: 'PYQs', icon: <FileCheck2 className="w-4 h-4" /> },
    { id: 'analysis', label: 'Analysis', icon: <BarChart3 className="w-4 h-4" /> },
  ];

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
      : activeView === 'notes'
      ? 'Short Notes (PCB)'
      : activeView === 'revision'
      ? 'Flashcards'
      : activeView === 'pyq'
      ? 'NEET PYQs (37 Years)'
      : activeView === 'builder'
      ? 'Mock Test Builder'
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
      <div className="h-14 px-5 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/90 shrink-0">
        <button
          onClick={() => navigateTo('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="w-7 h-7 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center text-xs font-mono font-semibold shrink-0">
            KN
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
              Know Your NCERT
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              NEET PCB · {CHAPTERS.length} Ch.
            </div>
          </div>
        </button>

        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Grouped Main Navigation */}
      <nav className="flex-1 px-3 py-3.5 space-y-4 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-0.5">
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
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
                  className={`relative w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/70 dark:hover:bg-[#19191D]/70 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`${layoutPrefix}-sidebar-active-bg`}
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-zinc-900/[0.06] dark:bg-zinc-800/90"
                    >
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    </motion.span>
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="relative z-10 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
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
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800/90 space-y-3.5 shrink-0">
        {/* Account & Cross-Device Sync Block */}
        {authUser ? (
          <div className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#151519] space-y-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {authUser.photoURL ? (
                <img
                  src={authUser.photoURL}
                  alt={authUser.displayName ?? 'Profile'}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-700 object-cover shrink-0"
                />
              ) : (
                <span className="w-7 h-7 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-[11px] font-mono font-medium flex items-center justify-center shrink-0">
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
                setShowAuthModal(true);
              }}
              disabled={authBusy || !authReady}
              className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] hover:bg-zinc-50 dark:hover:bg-[#1B1B20] text-xs font-medium text-zinc-800 dark:text-zinc-100 transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {authBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <LogIn className="w-3.5 h-3.5" />
              )}
              <span>Sign in / Sync</span>
            </button>
            <p className="text-[11px] text-center text-zinc-500 dark:text-zinc-400">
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
          <div className="flex items-center justify-between text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            <span>Syllabus Progress</span>
            <span>
              {totalAttempted}/{ALL_QUESTIONS.length}
            </span>
          </div>
          <div className="h-1 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  (totalAttempted / ALL_QUESTIONS.length) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 pt-1">
          <button
            onClick={handleToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-[#1A1A1F] flex items-center justify-center transition-colors cursor-pointer"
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
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-[#1A1A1F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            title="Import Progress Backup (JSON)"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-[#1A1A1F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowResetModal(true)}
            title="Reset All Progress"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-red-500 hover:border-red-500/40 flex items-center justify-center transition-colors cursor-pointer"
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
        <aside className="hidden lg:flex lg:flex-col w-60 fixed inset-y-0 left-0 border-r border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#111218] z-30">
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
                className="relative w-64 max-w-[80vw] bg-white dark:bg-[#101013] border-r border-zinc-200 dark:border-zinc-800 h-full pt-safe pb-safe z-10"
              >
                {renderSidebarContent('mobile')}
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Main Content Shell */}
        <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
          {/* Top Utility Header */}
          <header className="sticky top-0 z-20 h-[calc(3.5rem+env(safe-area-inset-top,0px))] pt-safe px-4 sm:px-8 border-b border-zinc-200/80 dark:border-zinc-800/90 bg-[#F6F7FB]/98 dark:bg-[#0B0C11]/98 lg:bg-[#F6F7FB]/90 lg:dark:bg-[#0B0C11]/90 lg:backdrop-blur-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {topBarTitle}
              </span>
              <span
                title="Days remaining to NEET UG"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs border border-indigo-500/20 bg-indigo-500/8 dark:bg-indigo-500/15 text-[#1E1B5E] dark:text-indigo-200 whitespace-nowrap shrink-0"
              >
                <span className="font-mono font-semibold tabular-nums">{neetDaysLeft}d</span>
                <span className="font-sans opacity-80">to NEET</span>
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowGlobalSearch(true)}
                aria-label="Search NCERT"
                className="h-9 px-2.5 sm:px-3 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline font-sans">Search</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono tabular-nums rounded border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={handleToggleTheme}
                className="h-9 w-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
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
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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
                <div className="max-w-6xl mx-auto px-4 sm:px-8 py-2 flex items-center justify-between gap-3 text-xs font-medium">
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
            className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-7 ${
              activeView === 'practice'
                ? 'pb-[calc(2rem+env(safe-area-inset-bottom,0px))]'
                : 'pb-[calc(6rem+env(safe-area-inset-bottom,0px))] lg:pb-8'
            }`}
          >
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.12, ease: MOTION_EASE }}
            >
              <Suspense fallback={<ViewLoadingSkeleton />}>
              {activeView === 'dashboard' && (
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
                  onStartDailyChallenge={startDailyChallenge}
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
              )}

              {activeView === 'analysis' && (
                <AnalysisView
                  progress={progress}
                  onStartChapter={startChapterPractice}
                  onStartMistakeDrill={() => startMistakeDrill()}
                  onUpdateDailyGoal={handleUpdateDailyGoal}
                />
              )}

              {activeView === 'chapters' && (
                <ChaptersView
                  progress={progress}
                  resumeCursors={resumeCursors}
                  initialSubject={chaptersInitialSubject}
                  onClearInitialSubject={() => setChaptersInitialSubject(undefined)}
                  onStartChapter={startChapterPractice}
                />
              )}

              {activeView === 'study-path' && (
                <StudyPathView
                  progress={progress}
                  onRecordAttempt={handleRecordAttempt}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveSession={handleSaveSession}
                  onNotify={(msg) => setToastMessage(msg)}
                />
              )}

              {activeView === 'linewise' && (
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
              )}

              {activeView === 'organic-lab' && (
                <OrganicLabView
                  introTriggerNonce={organicLabIntroNonce}
                  onNotify={(msg) => setToastMessage(msg)}
                />
              )}

              {activeView === 'notes' && (
                <ShortNotesView
                  isAdmin={isAdmin}
                  authUser={authUser}
                  initialSearchQuery={shortNotesInitialQuery}
                  onClearInitialSearchQuery={() => setShortNotesInitialQuery('')}
                  onStartChapter={startChapterPractice}
                  onNotify={(msg) => setToastMessage(msg)}
                />
              )}

              {activeView === 'revision' && (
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
              )}

              {activeView === 'pyq' && (
                <PyqView
                  progress={progress}
                  resumeCursors={resumeCursors}
                  onStartChapter={startChapterPractice}
                  onStartCustomMock={startCustomMock}
                />
              )}

              {activeView === 'builder' && (
                <MockTestBuilderView
                  progress={progress}
                  onStartCustomMock={startCustomMock}
                />
              )}

              {activeView === 'mistakes' && (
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
              )}

              {activeView === 'ai-notes' && (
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
              )}

              {activeView === 'my-notes' && (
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
              )}

              {activeView === 'bookmarks' && (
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
              )}

              {activeView === 'admin-add-questions' && (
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
              )}

              {activeView === 'admin-users' && (
                <AdminUsersView
                  authUser={authUser}
                  users={adminUsers}
                  reports={adminReports}
                  onRefreshUsers={handleRefreshAdminUsers}
                  onRefreshAuthUser={handleRefreshAuthUser}
                  onNotify={(msg) => setToastMessage(msg)}
                />
              )}

              {activeView === 'admin-reports' && (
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
              )}

              {activeView === 'admin-api' && (
                <AdminApiUsageView
                  authUser={authUser}
                  usageLogs={adminAiUsageLogs}
                  onRefreshLogs={handleRefreshAdminAiUsageLogs}
                  onDeleteLog={handleDeleteAdminAiUsageLog}
                  onRefreshAuthUser={handleRefreshAuthUser}
                  onNotify={(msg) => setToastMessage(msg)}
                />
              )}

              {activeView === 'practice' && sessionConfig && (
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
                />
              )}
              </Suspense>
            </motion.div>
          </main>

          {/* Website Footer */}
          <footer
            className={`w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 ${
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

        {/* Persistent Mobile Bottom Navigation Bar */}
        {activeView !== 'practice' && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-zinc-200/85 dark:border-zinc-800/90 bg-white dark:bg-[#111218] pb-safe shadow-[0_-4px_20px_rgba(30,27,94,0.05)]"
          >
            <div className="flex items-center justify-between h-16 px-2 max-w-xl mx-auto">
              {mobileBottomTabs.map((tab) => {
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateTo(tab.id)}
                    className={`relative flex-1 flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1E1B5E] dark:text-indigo-300'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mobile-bottom-tab-indicator"
                        transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-[2.5px] rounded-full bg-[#1E1B5E] dark:bg-indigo-400"
                      />
                    )}
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Question Error Report & Suggestion Modal */}
        <ReportQuestionModal
          question={reportingQuestion}
          authUser={authUser}
          onClose={() => setReportingQuestion(null)}
          onRequestSignIn={() => {
            setAuthFormError(null);
            setShowAuthModal(true);
          }}
          onSubmitReport={handleSubmitQuestionReport}
        />

        {/* Admin Live Question Editor Modal */}
        <AdminQuestionEditorModal
          question={editingQuestionTarget?.question ?? null}
          report={editingQuestionTarget?.report ?? null}
          authUser={authUser}
          onRefreshAuthUser={handleRefreshAuthUser}
          onClose={() => setEditingQuestionTarget(null)}
          onSaveOverride={handleSaveQuestionOverride}
          onRevertOverride={handleRevertQuestionOverride}
        />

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
              <div className="relative px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-white/95 dark:bg-[#141716]/95 backdrop-blur-md shadow-xl flex items-center gap-3 overflow-visible">
                <ConfettiBurst active count={18} />
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4" />
                </div>
                <div className="pr-1">
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50 whitespace-nowrap">
                    Daily Goal Hit!
                  </p>
                  <p className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {dailyGoalBanner.goal} NCERT Qs completed today
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDailyGoalBanner(null)}
                  aria-label="Dismiss goal celebration"
                  className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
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
              className={`fixed right-5 z-50 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#19191D] text-xs font-medium text-zinc-900 dark:text-zinc-100 shadow-lg overflow-hidden ${
                activeView === 'practice'
                  ? 'bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))]'
                  : 'bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-5'
              }`}
            >
              <span>{toastMessage}</span>
              <span className="animate-toast-drain absolute left-0 right-0 bottom-0 h-[2px] bg-emerald-500/80 dark:bg-emerald-400/80" />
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
                className="w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-6 space-y-4 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {authModalMode === 'signup' ? 'Create cloud sync account' : 'Sign in to Know Your NCERT'}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Sync your NEET progress, bookmarks &amp; mistakes across devices
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAuthModal(false)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {authFormError && (
                  <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                    {authFormError}
                  </div>
                )}

                <form onSubmit={handleEmailAuth} className="space-y-3">
                  {authModalMode === 'signup' && (
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Sahil"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        Password
                      </label>
                      {authModalMode === 'signin' && (
                        <button
                          type="button"
                          onClick={handlePasswordReset}
                          className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 cursor-pointer"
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
                      className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="w-full py-2.5 rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 text-xs font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {authBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{authModalMode === 'signup' ? 'Create Account & Sync' : 'Sign In with Email'}</span>
                  </button>
                </form>

                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                  <span>
                    {authModalMode === 'signup' ? 'Already have an account?' : 'New here?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthFormError(null);
                      setAuthModalMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                    }}
                    className="font-medium text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer"
                  >
                    {authModalMode === 'signup' ? 'Sign in instead' : 'Create free account'}
                  </button>
                </div>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                  </div>
                  <div className="relative flex justify-center text-[11px]">
                    <span className="px-2 bg-white dark:bg-[#131316] text-zinc-400">or</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authBusy}
                  className="w-full py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] hover:bg-zinc-50 dark:hover:bg-[#1F1F24] text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Continue with Google</span>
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
                className="w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-6 space-y-4 shadow-2xl"
              >
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Reset all study progress?
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {authUser
                    ? 'This will clear your synced attempts, performance trends, bookmarks, personal notes, and mistake notebook across all devices for this account. Export a JSON backup first if you want to keep your history.'
                    : 'This will clear your attempted answers, performance trends, bookmarks, personal notes, and mistake notebook from this browser. Export a JSON backup first if you want to keep your history.'}
                </p>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => setShowResetModal(false)}
                    className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmReset}
                    className="px-3.5 py-2 text-xs font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                  >
                    Reset Progress
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global NCERT Search Modal (Ctrl+K) */}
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

        {/* 20-Second NEET Goal Onboarding Modal */}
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

        {/* 1-Tap Shareable NEET Streak & Accuracy Card Modal */}
        <ShareProgressCardModal
          isOpen={showShareCardModal}
          studentName={authUser?.displayName || 'NEET Aspirant'}
          streak={shareCardMetrics.streak}
          todayAttempted={shareCardMetrics.todayAttempted}
          dailyGoal={progress.dailyGoal ?? 50}
          totalAttempted={shareCardMetrics.totalAttempted}
          totalQuestions={ALL_QUESTIONS.length}
          accuracy={shareCardMetrics.accuracy}
          projectedScore={shareCardMetrics.projectedScore}
          profile={neetProfile}
          onClose={() => setShowShareCardModal(false)}
          onNotify={(msg) => setToastMessage(msg)}
        />
      </div>
    </MotionConfig>
  );
}
