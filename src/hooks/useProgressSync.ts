import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ensureFirestoreNetworkEnabled,
  isFirestoreWriteQuotaExhausted,
  isQuotaExceededError,
  isTransientNetworkError,
} from '../firebase';
import type { SyncState } from '../types/app';
import type { UserProgressState } from '../types/ncert';
import {
  clearProfileReadyCache,
  ensureProfileReady,
  ensureUserSignupRegistered,
  hasAnyProgress,
  hasPendingCloudBuffers,
  mergeProgressToCloud,
  subscribeToUserProgress,
} from '../utils/cloudSync';
import {
  EMPTY_PROGRESS,
  clearLegacyRevisionState,
  clearUserBackup,
  loadProgress,
  loadUserBackup,
  saveProgress,
  saveUserBackup,
} from '../utils/storage';

export interface UseProgressSyncOptions {
  authUser: User | null;
  authReady: boolean;
  setToastMessage: (msg: string | null) => void;
}

export function useProgressSync({
  authUser,
  authReady,
  setToastMessage,
}: UseProgressSyncOptions) {
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const progressRef = useRef<UserProgressState>(progress);
  progressRef.current = progress;

  const [syncState, setSyncState] = useState<SyncState>('local');
  const [cloudSyncUnavailable, setCloudSyncUnavailable] = useState(false);
  const [cloudBannerDismissed, setCloudBannerDismissed] = useState(false);

  const cloudSubscribedRef = useRef(false);
  const inFlightWritesRef = useRef(0);
  const deferredCloudStateRef = useRef<UserProgressState | null>(null);
  const autoRetryCountRef = useRef(0);
  const [syncRetryNonce, setSyncRetryNonce] = useState(0);

  const setToastMessageRef = useRef(setToastMessage);
  setToastMessageRef.current = setToastMessage;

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
      setToastMessageRef.current(
        'Sync thodi der ke liye ruka hai. Aapka data is device par safe hai.'
      );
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
      setToastMessageRef.current('Cloud sync paused briefly. Your local answers are safe.');
    }
  }, []);

  const handleSignedOutReset = useCallback(() => {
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
  }, []);

  const handleSignedInHydrate = useCallback((user: User) => {
    if (!hasAnyProgress(progressRef.current)) {
      const localUserBackup = loadUserBackup(user.uid);
      if (hasAnyProgress(localUserBackup)) {
        progressRef.current = localUserBackup;
        setProgress(localUserBackup);
      }
    }
  }, []);

  // Debounced local persistence so rapid option clicks / navigation never block the UI thread with synchronous JSON.stringify
  const pendingLocalPersistRef = useRef<(() => void) | null>(null);
  const mergingGuestRef = useRef(false);
  const isBootstrappingRef = useRef(false);
  useEffect(() => {
    if (!authReady) return;
    const persistNow = () => {
      if (!authUser) {
        saveProgress(progressRef.current);
      } else if (
        !mergingGuestRef.current &&
        (syncState === 'local' ||
          syncState === 'offline' ||
          syncState === 'syncing' ||
          syncState === 'error' ||
          hasPendingCloudBuffers())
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

  // Retry cloud sync automatically when browser regains network connectivity or after a transient timeout
  useEffect(() => {
    const onOnline = () => {
      autoRetryCountRef.current = 0;
      if (!isFirestoreWriteQuotaExhausted()) {
        void ensureFirestoreNetworkEnabled();
      }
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

  // Real-time Firestore Cross-Device Sync tied to signed-in user
  useEffect(() => {
    if (!authUser) return;
    let unsubscribeCloud: (() => void) | null = null;
    let cancelled = false;
    cloudSubscribedRef.current = false;
    isBootstrappingRef.current = true;

    const bootstrapSync = async () => {
      setSyncState('connecting');

      try {
        if (!isFirestoreWriteQuotaExhausted()) {
          await ensureFirestoreNetworkEnabled();
        }
        await ensureProfileReady(authUser);
        if (cancelled) return;
        // Guarantee /userSignups/{uid} is registered even on returning Email/Password logins or after reconnect
        void ensureUserSignupRegistered(authUser).catch((err) => {
          console.error('Could not register user signup record:', err);
        });

        // Snapshot any pre-existing offline user backup BEFORE guest merge so debounced saves cannot duplicate guest progress
        const offlineUserBackup = loadUserBackup(authUser.uid);

        // Merge any pre-sign-in local guest progress seamlessly into the user's cloud account
        const localGuest = loadProgress();
        if (hasAnyProgress(localGuest)) {
          mergingGuestRef.current = true;
          try {
            setSyncState('syncing');
            await mergeProgressToCloud(authUser, localGuest);
            if (cancelled) return;
            saveProgress(EMPTY_PROGRESS);
            clearLegacyRevisionState();
            setToastMessageRef.current('Local progress merged and synced to your account.');
          } finally {
            mergingGuestRef.current = false;
          }
        }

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
            isBootstrappingRef.current = false;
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
            isBootstrappingRef.current = false;
            handleSyncFailure(err);
          }
        );
      } catch (err) {
        if (cancelled) return;
        isBootstrappingRef.current = false;
        handleSyncFailure(err);
      }
    };

    void bootstrapSync();

    return () => {
      cancelled = true;
      cloudSubscribedRef.current = false;
      isBootstrappingRef.current = false;
      mergingGuestRef.current = false;
      if (unsubscribeCloud) unsubscribeCloud();
    };
  }, [authUser, syncRetryNonce, handleSyncFailure]);

  const runCloudWrite = useCallback(
    async (task: (user: User) => Promise<void>) => {
      if (!authUser || isFirestoreWriteQuotaExhausted()) return;
      inFlightWritesRef.current += 1;
      setSyncState('syncing');
      try {
        await ensureFirestoreNetworkEnabled();
        // Guarantee /users/{uid} exists on Firestore before any subcollection read/write
        await ensureProfileReady(authUser);
        await task(authUser);
        if (inFlightWritesRef.current <= 1 && !hasPendingCloudBuffers()) {
          setSyncState('synced');
          setCloudSyncUnavailable(false);
        }
        if (!cloudSubscribedRef.current && !isBootstrappingRef.current) {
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

  return {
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
  };
}
