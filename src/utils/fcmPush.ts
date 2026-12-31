import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import type { NotificationCategory } from '../types/notifications';

export type FcmPushStatus = 'registered' | 'permission-denied' | 'unavailable' | 'error';

interface CapPushPlugin {
  checkPermissions?: () => Promise<{ receive?: string }>;
  requestPermissions?: () => Promise<{ receive?: string }>;
  register?: () => Promise<void>;
  addListener?: (
    event: string,
    cb: (data: Record<string, unknown>) => void
  ) => Promise<{ remove: () => Promise<void> }>;
}

const FCM_TOKEN_KEY = 'kyn-fcm-token-v1';

function getNativePushPlugin(): CapPushPlugin | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    Capacitor?: { Plugins?: { PushNotifications?: CapPushPlugin } };
  };
  return w.Capacitor?.Plugins?.PushNotifications ?? null;
}

export function isNativeFcmSupported(): boolean {
  return getNativePushPlugin() !== null;
}

export function getSavedFcmToken(): string | null {
  try {
    return localStorage.getItem(FCM_TOKEN_KEY);
  } catch {
    return null;
  }
}

async function saveTokenToFirestore(
  userUid: string | null,
  userEmail: string | null,
  token: string
): Promise<void> {
  try {
    localStorage.setItem(FCM_TOKEN_KEY, token);
  } catch {
    // ignore storage errors
  }
  if (!userUid) return;
  try {
    await setDoc(
      doc(db, 'fcm_tokens', userUid),
      {
        uid: userUid,
        email: (userEmail || '').trim().toLowerCase(),
        token,
        platform: 'android',
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Fail gracefully if Firestore rules aren't published yet
  }
}

export async function registerFcmPush(options: {
  userUid: string | null;
  userEmail: string | null;
  onForegroundAlert?: (alert: {
    title: string;
    message: string;
    category?: NotificationCategory;
  }) => void;
  onNotificationTap?: () => void;
}): Promise<{ status: FcmPushStatus; token?: string }> {
  const push = getNativePushPlugin();
  if (!push?.requestPermissions || !push?.register) {
    return { status: 'unavailable' };
  }

  try {
    const perm = await push.requestPermissions();
    if (perm?.receive !== 'granted') {
      return { status: 'permission-denied' };
    }

    let resolvedToken: string | undefined;

    if (push.addListener) {
      await push.addListener('registration', (data) => {
        const token = typeof data.value === 'string' ? data.value.trim() : '';
        if (token) {
          resolvedToken = token;
          void saveTokenToFirestore(options.userUid, options.userEmail, token);
        }
      });

      await push.addListener('pushNotificationReceived', (data) => {
        const title = typeof data.title === 'string' ? data.title.trim() : 'Neo Prep Alert';
        const body = typeof data.body === 'string' ? data.body.trim() : '';
        if (title || body) {
          options.onForegroundAlert?.({ title, message: body, category: 'info' });
        }
      });

      await push.addListener('pushNotificationActionPerformed', () => {
        options.onNotificationTap?.();
      });
    }

    await push.register();
    return { status: 'registered', token: resolvedToken ?? getSavedFcmToken() ?? undefined };
  } catch {
    return { status: 'error' };
  }
}
