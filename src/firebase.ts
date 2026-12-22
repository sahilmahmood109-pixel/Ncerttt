import { initializeApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth } from 'firebase/auth';
import {
  Firestore,
  disableNetwork,
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
let dbInstance: Firestore;
try {
  // Force HTTP long-polling instead of WebChannel streaming, which frequently hangs past
  // Firestore's 10s timeout in embedded iframes, Android WebViews, and mobile NAT/proxies.
  dbInstance = initializeFirestore(
    app,
    { experimentalForceLongPolling: true },
    firebaseConfig.firestoreDatabaseId
  );
} catch {
  dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
}
export const db = dbInstance;
export const auth = getAuth(app);
export const firebaseOAuthClientId = firebaseConfig.oAuthClientId;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export const FIRESTORE_QUOTA_UPGRADE_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;

const FIRESTORE_QUOTA_STORAGE_KEY = 'kyn_firestore_write_quota_pt_date_v1';
let memoryWriteQuotaDatePt = '';
let networkPausedForQuota = false;

export function getCurrentPacificDateKey(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // fallback below
  }
  return new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function isFirestoreWriteQuotaExhausted(): boolean {
  const todayPt = getCurrentPacificDateKey();
  if (memoryWriteQuotaDatePt === todayPt) return true;
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem(FIRESTORE_QUOTA_STORAGE_KEY);
    if (stored === todayPt) {
      memoryWriteQuotaDatePt = todayPt;
      return true;
    }
    if (stored && stored !== todayPt) {
      window.localStorage.removeItem(FIRESTORE_QUOTA_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

/**
 * Trips the daily write-quota circuit breaker until midnight Pacific and pauses
 * Firestore's background network stream in the current tab so the SDK stops
 * spamming `resource-exhausted` / `Using maximum backoff delay` retries.
 */
export function markFirestoreWriteQuotaExhausted(pauseActiveStream = true): void {
  const todayPt = getCurrentPacificDateKey();
  memoryWriteQuotaDatePt = todayPt;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(FIRESTORE_QUOTA_STORAGE_KEY, todayPt);
    } catch {
      // ignore storage errors
    }
  }
  if (pauseActiveStream && !networkPausedForQuota) {
    networkPausedForQuota = true;
    void disableNetwork(db).catch(() => undefined);
  }
}

export async function ensureFirestoreNetworkEnabled(): Promise<void> {
  if (!networkPausedForQuota) return;
  try {
    await enableNetwork(db);
    networkPausedForQuota = false;
  } catch {
    // ignore
  }
}

export function isQuotaExceededError(error: unknown): boolean {
  const code = String((error as { code?: string })?.code ?? '').toLowerCase();
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    code === 'resource-exhausted' ||
    msg.includes('quota limit exceeded') ||
    msg.includes('quota exceeded') ||
    msg.includes('resource-exhausted') ||
    msg.includes('free daily write units') ||
    msg.includes('free daily read units')
  );
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  if (isQuotaExceededError(error)) {
    markFirestoreWriteQuotaExhausted(true);
    const quotaMsg =
      'Daily Firestore free-tier quota limit reached (resets at midnight Pacific). Local progress remains safe.';
    console.warn(`[Firestore Quota] ${operationType} on ${path ?? 'unknown'}: ${quotaMsg}`);
    throw new Error(`Quota limit exceeded: ${quotaMsg}`);
  }

  if (isTransientNetworkError(error)) {
    const offlineMsg = error instanceof Error ? error.message : String(error);
    console.warn(`[Firestore Offline] ${operationType} on ${path ?? 'unknown'}: ${offlineMsg}`);
    throw error instanceof Error ? error : new Error(offlineMsg);
  }

  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function isContentionError(error: unknown): boolean {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  const code = String((error as { code?: string })?.code ?? '').toLowerCase();
  return (
    code === 'aborted' ||
    code === 'deadline-exceeded' ||
    code === 'cancelled' ||
    msg.includes('aborted') ||
    msg.includes('contention') ||
    msg.includes('deadline-exceeded') ||
    msg.includes('transaction failed')
  );
}

export function isTransientNetworkError(error: unknown): boolean {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  const code = String((error as { code?: string })?.code ?? '').toLowerCase();
  return (
    isContentionError(error) ||
    code === 'unavailable' ||
    code === 'internal' ||
    msg.includes('unavailable') ||
    msg.includes('client is offline') ||
    msg.includes('could not reach cloud firestore') ||
    msg.includes("backend didn't respond") ||
    msg.includes('network-request-failed') ||
    msg.includes('failed to fetch') ||
    msg.includes('connection failed')
  );
}

let connectionTestStarted = false;
let reconnectListenerAttached = false;

function shouldSkipConnectionProbe(): boolean {
  return (
    networkPausedForQuota ||
    isFirestoreWriteQuotaExhausted() ||
    (typeof navigator !== 'undefined' && navigator.onLine === false)
  );
}

function attachReconnectListener() {
  if (typeof window === 'undefined' || reconnectListenerAttached) return;
  reconnectListenerAttached = true;
  const cleanup = () => {
    window.removeEventListener('online', handleReconnect);
    document.removeEventListener('visibilitychange', handleVisibilityReconnect);
    reconnectListenerAttached = false;
  };
  const handleReconnect = () => {
    cleanup();
    connectionTestStarted = false;
    if (!networkPausedForQuota && !isFirestoreWriteQuotaExhausted()) {
      void enableNetwork(db)
        .catch(() => undefined)
        .then(() => testConnection());
    }
  };
  const handleVisibilityReconnect = () => {
    if (document.visibilityState === 'visible' && navigator.onLine !== false) {
      handleReconnect();
    }
  };
  window.addEventListener('online', handleReconnect, { once: true });
  document.addEventListener('visibilitychange', handleVisibilityReconnect);
}

async function testConnection() {
  if (connectionTestStarted) return;
  if (networkPausedForQuota || isFirestoreWriteQuotaExhausted()) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    attachReconnectListener();
    return;
  }
  connectionTestStarted = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (shouldSkipConnectionProbe()) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        attachReconnectListener();
      }
      return;
    }
    const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
    const code = String((error as { code?: string })?.code ?? '').toLowerCase();
    if (code === 'permission-denied') {
      // Fast rule rejection confirms Firestore backend is reachable and healthy.
      return;
    }
    if (
      msg.includes('the client is offline') ||
      msg.includes('could not reach cloud firestore') ||
      msg.includes("backend didn't respond")
    ) {
      // Avoid firing a duplicate getDocFromServer back-to-back after a 10s timeout;
      // re-enable network and re-test only once the browser reports coming back online.
      attachReconnectListener();
      console.warn('Firestore is currently operating in offline mode; will reconnect automatically.');
    }
  }
}

function scheduleConnectionTest() {
  if (typeof window === 'undefined') return;
  const run = () => {
    window.setTimeout(() => {
      void testConnection();
    }, 1500);
  };
  if (document.readyState === 'complete') {
    run();
  } else {
    window.addEventListener('load', run, { once: true });
  }
}

scheduleConnectionTest();
