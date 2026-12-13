import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { auth } from '../firebase';
import type { AppView } from '../types/app';
import type {
  AiUsageLogRecord,
  QuestionReport,
  QuestionReportStatus,
  UserSignupRecord,
} from '../types/ncert';
import {
  deleteAiUsageLogByAdmin,
  deleteQuestionReportByAdmin,
  ensureAdminRecordInCloud,
  fetchAdminAiUsageLogs,
  fetchAdminUserSignups,
  isAdminUser,
  refreshAdminVerificationIfNeeded,
  subscribeToAdminAiUsageLogs,
  subscribeToAdminQuestionReports,
  subscribeToAdminUserSignups,
  updateQuestionReportByAdmin,
} from '../utils/cloudSync';

const EMPTY_REPORTS: QuestionReport[] = [];
const EMPTY_USERS: UserSignupRecord[] = [];
const EMPTY_LOGS: AiUsageLogRecord[] = [];

export interface UseAdminDataOptions {
  authUser: User | null;
  activeView: AppView;
  syncRetryNonce: number;
  setAuthUser: (user: User | null) => void;
  onSyncRetry: () => void;
  handleSyncFailure: (err: unknown) => void;
  handleRefreshAuthUser: () => Promise<void>;
  setToastMessage: (msg: string | null) => void;
}

export function useAdminData({
  authUser,
  activeView,
  syncRetryNonce,
  setAuthUser,
  onSyncRetry,
  handleSyncFailure,
  handleRefreshAuthUser,
  setToastMessage,
}: UseAdminDataOptions) {
  const [adminReports, setAdminReports] = useState<QuestionReport[]>([]);
  const [adminUsers, setAdminUsers] = useState<UserSignupRecord[]>([]);
  const [adminAiUsageLogs, setAdminAiUsageLogs] = useState<AiUsageLogRecord[]>([]);

  const setAuthUserRef = useRef(setAuthUser);
  setAuthUserRef.current = setAuthUser;
  const onSyncRetryRef = useRef(onSyncRetry);
  onSyncRetryRef.current = onSyncRetry;
  const setToastMessageRef = useRef(setToastMessage);
  setToastMessageRef.current = setToastMessage;

  const isAdmin = isAdminUser(authUser);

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
          setAuthUserRef.current(auth.currentUser);
          onSyncRetryRef.current();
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
        setToastMessageRef.current('API usage log deleted.');
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
  );

  const handleUpdateReportStatus = useCallback(
    async (reportId: string, status: QuestionReportStatus) => {
      try {
        await updateQuestionReportByAdmin(reportId, { status });
        setToastMessageRef.current(`Report marked as ${status}.`);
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
        setToastMessageRef.current('Question report deleted.');
      } catch (err) {
        handleSyncFailure(err);
      }
    },
    [handleSyncFailure]
  );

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
      onSyncRetryRef.current();
      setToastMessageRef.current(`Synced ${latest.length} registered user(s) from Firestore.`);
    } catch (err) {
      handleSyncFailure(err);
    }
  }, [authUser, handleRefreshAuthUser, handleSyncFailure]);

  const pendingAdminReportCount = useMemo(
    () => (isAdmin ? adminReports.filter((r) => r.status === 'pending').length : 0),
    [isAdmin, adminReports]
  );

  return {
    isAdmin,
    adminReports: isAdmin ? adminReports : EMPTY_REPORTS,
    adminUsers: isAdmin ? adminUsers : EMPTY_USERS,
    adminAiUsageLogs: isAdmin ? adminAiUsageLogs : EMPTY_LOGS,
    pendingAdminReportCount,
    handleRefreshAdminUsers,
    handleRefreshAdminAiUsageLogs,
    handleDeleteAdminAiUsageLog,
    handleUpdateReportStatus,
    handleUpdateReportAdminNote,
    handleDeleteReport,
  };
}
