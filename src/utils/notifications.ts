import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase';
import {
  canSendNotifications,
  type AppNotification,
  type NotificationCategory,
  type NotificationPreferences,
} from '../types/notifications';

const PREFS_KEY = 'kyn-notification-prefs-v1';
const COLLECTION_NAME = 'broadcast_notifications';

export const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
  enabled: true,
  soundEnabled: true,
  systemPopupEnabled: false,
  lastReadAtMs: 0,
};

export function loadNotificationPrefs(): NotificationPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_NOTIFICATION_PREFS };
    const parsed = JSON.parse(raw) as Partial<NotificationPreferences>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      systemPopupEnabled:
        typeof parsed.systemPopupEnabled === 'boolean' ? parsed.systemPopupEnabled : false,
      lastReadAtMs:
        typeof parsed.lastReadAtMs === 'number' && Number.isFinite(parsed.lastReadAtMs)
          ? parsed.lastReadAtMs
          : 0,
    };
  } catch {
    return { ...DEFAULT_NOTIFICATION_PREFS };
  }
}

export function saveNotificationPrefs(prefs: NotificationPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

type NotificationPermissionState = 'granted' | 'denied' | 'default' | 'unsupported';

interface CapLocalNotificationsPlugin {
  checkPermissions?: () => Promise<{ display?: string }>;
  requestPermissions?: () => Promise<{ display?: string }>;
  createChannel?: (opts: {
    id: string;
    name: string;
    description?: string;
    importance?: number;
    visibility?: number;
    vibration?: boolean;
    lights?: boolean;
  }) => Promise<void>;
  schedule?: (opts: {
    notifications: Array<{
      id: number;
      title: string;
      body: string;
      channelId?: string;
      schedule?: { at?: Date };
    }>;
  }) => Promise<void>;
}

const HEADS_UP_CHANNEL_ID = 'kyn_heads_up_alerts';
let channelCreated = false;

function getNativeLocalNotifications(): CapLocalNotificationsPlugin | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    Capacitor?: { Plugins?: { LocalNotifications?: CapLocalNotificationsPlugin } };
  };
  return w.Capacitor?.Plugins?.LocalNotifications ?? null;
}

function mapNativePermission(raw?: string): NotificationPermissionState {
  if (raw === 'granted') return 'granted';
  if (raw === 'denied') return 'denied';
  if (raw === 'prompt' || raw === 'prompt-with-rationale') return 'default';
  return 'default';
}

async function ensureHeadsUpChannel(): Promise<void> {
  if (channelCreated) return;
  const plugin = getNativeLocalNotifications();
  if (!plugin?.createChannel) return;
  try {
    await plugin.createChannel({
      id: HEADS_UP_CHANNEL_ID,
      name: 'Neo Prep Alerts',
      description: 'Live announcements, exam alerts, and practice reminders',
      importance: 5, // IMPORTANCE_HIGH => Android heads-up banner from top
      visibility: 1, // VISIBILITY_PUBLIC
      vibration: true,
      lights: true,
    });
    channelCreated = true;
  } catch {
    // ignore channel creation errors on older webviews
  }
}

export function getSystemNotificationPermission(): NotificationPermissionState {
  if (getNativeLocalNotifications()) {
    return 'default';
  }
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function getSystemNotificationPermissionAsync(): Promise<NotificationPermissionState> {
  const native = getNativeLocalNotifications();
  if (native?.checkPermissions) {
    try {
      const res = await native.checkPermissions();
      return mapNativePermission(res?.display);
    } catch {
      return 'default';
    }
  }
  return getSystemNotificationPermission();
}

export async function requestSystemNotificationPermission(): Promise<NotificationPermissionState> {
  const native = getNativeLocalNotifications();
  if (native?.requestPermissions) {
    try {
      await ensureHeadsUpChannel();
      const res = await native.requestPermissions();
      return mapNativePermission(res?.display);
    } catch {
      return 'denied';
    }
  }
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export async function triggerLocalNotificationAsync(
  title: string,
  body: string
): Promise<boolean> {
  const native = getNativeLocalNotifications();
  if (native?.schedule) {
    try {
      const perm = native.checkPermissions ? await native.checkPermissions() : { display: 'granted' };
      if (perm?.display !== 'granted') return false;
      await ensureHeadsUpChannel();
      await native.schedule({
        notifications: [
          {
            id: Math.floor(Date.now() % 2147483000),
            title,
            body,
            channelId: HEADS_UP_CHANNEL_ID,
            schedule: { at: new Date(Date.now() + 250) },
          },
        ],
      });
      return true;
    } catch {
      return false;
    }
  }
  return triggerLocalNotification(title, body);
}

export function triggerLocalNotification(title: string, body: string): boolean {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    new Notification(title, {
      body,
      tag: `kyn-notif-${Date.now()}`,
    });
    return true;
  } catch {
    return false;
  }
}

export function subscribeToBroadcastNotifications(
  onUpdate: (items: AppNotification[]) => void,
  onError?: (err: unknown) => void
): () => void {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAtMs', 'desc'),
      limit(30)
    );
    return onSnapshot(
      q,
      (snap) => {
        const items: AppNotification[] = snap.docs
          .map((d) => {
            const data = d.data() as Record<string, unknown>;
            const cat = String(data.category || 'info');
            const category: NotificationCategory =
              cat === 'update' || cat === 'exam' || cat === 'urgent' ? cat : 'info';
            return {
              id: d.id,
              title: String(data.title || '').trim(),
              message: String(data.message || '').trim(),
              category,
              senderEmail: String(data.senderEmail || '').trim(),
              createdAtMs: Number(data.createdAtMs || 0) || Date.now(),
              ...(typeof data.actionUrl === 'string' && data.actionUrl.trim()
                ? { actionUrl: data.actionUrl.trim() }
                : {}),
            };
          })
          .filter((n) => n.title.length > 0 && n.message.length > 0);
        onUpdate(items);
      },
      (err) => {
        onError?.(err);
      }
    );
  } catch (err) {
    onError?.(err);
    return () => undefined;
  }
}

export interface SendBroadcastInput {
  title: string;
  message: string;
  category: NotificationCategory;
  senderEmail: string;
  actionUrl?: string;
}

export async function sendBroadcastNotification(
  input: SendBroadcastInput
): Promise<AppNotification> {
  if (!canSendNotifications(input.senderEmail)) {
    throw new Error('You do not have permission to send broadcast notifications.');
  }
  const title = input.title.trim().slice(0, 120);
  const message = input.message.trim().slice(0, 600);
  if (!title || !message) {
    throw new Error('Title and message are required.');
  }
  const actionUrl = (input.actionUrl || '').trim().slice(0, 400);
  if (actionUrl && !/^https?:\/\//i.test(actionUrl)) {
    throw new Error('Action link must start with http:// or https://');
  }

  const createdAtMs = Date.now();
  const id = `notif_${createdAtMs}_${Math.random().toString(36).slice(2, 7)}`;
  const payload: Record<string, unknown> = {
    id,
    title,
    message,
    category: input.category,
    senderEmail: input.senderEmail.trim().toLowerCase(),
    createdAtMs,
    createdAt: serverTimestamp(),
  };
  if (actionUrl) payload.actionUrl = actionUrl;

  await setDoc(doc(db, COLLECTION_NAME, id), payload);

  return {
    id,
    title,
    message,
    category: input.category,
    senderEmail: input.senderEmail.trim().toLowerCase(),
    createdAtMs,
    ...(actionUrl ? { actionUrl } : {}),
  };
}

export async function deleteBroadcastNotification(
  notifId: string,
  senderEmail: string
): Promise<void> {
  if (!canSendNotifications(senderEmail)) {
    throw new Error('You do not have permission to delete broadcast notifications.');
  }
  await deleteDoc(doc(db, COLLECTION_NAME, notifId));
}
