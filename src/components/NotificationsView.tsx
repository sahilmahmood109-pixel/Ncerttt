import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Bell,
  Check,
  ExternalLink,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  SPECIAL_NOTIFICATION_EMAIL,
  canSendNotifications,
  type AppNotification,
  type NotificationCategory,
  type NotificationPreferences,
} from '../types/notifications';
import {
  deleteBroadcastNotification,
  getSystemNotificationPermission,
  getSystemNotificationPermissionAsync,
  requestSystemNotificationPermission,
  sendBroadcastNotification,
  triggerLocalNotificationAsync,
} from '../utils/notifications';
import { getSavedFcmToken, isNativeFcmSupported } from '../utils/fcmPush';
import { OfflineDownloadsCard } from './OfflineDownloadsCard';

interface NotificationsViewProps {
  authUser: User | null;
  notifications: AppNotification[];
  prefs: NotificationPreferences;
  onUpdatePrefs: (next: NotificationPreferences) => void;
  onMarkAllRead: () => void;
  onNotify?: (msg: string) => void;
  onPreviewHeadsUp?: (alert: { title: string; message: string; category?: NotificationCategory }) => void;
}

const CATEGORY_META: Record<
  NotificationCategory,
  { label: string; pill: string; border: string }
> = {
  info: {
    label: 'Announcement',
    pill: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-900/60',
  },
  update: {
    label: 'App Update',
    pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-900/60',
  },
  exam: {
    label: 'NEET Alert',
    pill: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-900/60',
  },
  urgent: {
    label: 'Urgent',
    pill: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    border: 'border-rose-300 dark:border-rose-800/70',
  },
};

function formatTimeAgo(ms: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return 'Just now';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const days = Math.floor(hr / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  authUser,
  notifications,
  prefs,
  onUpdatePrefs,
  onMarkAllRead,
  onNotify,
  onPreviewHeadsUp,
}) => {
  const userEmail = authUser?.email?.trim().toLowerCase() ?? '';
  const canBroadcast = useMemo(() => canSendNotifications(userEmail), [userEmail]);
  const isSpecialBroadcaster = userEmail === SPECIAL_NOTIFICATION_EMAIL.toLowerCase();

  const [permState, setPermState] = useState(() => getSystemNotificationPermission());
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<NotificationCategory>('info');
  const [actionUrl, setActionUrl] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getSystemNotificationPermissionAsync().then((p) => {
      if (active) setPermState(p);
    });
    return () => {
      active = false;
    };
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.createdAtMs > prefs.lastReadAtMs).length,
    [notifications, prefs.lastReadAtMs]
  );

  const handleToggleSystemPopup = async () => {
    if (prefs.systemPopupEnabled) {
      onUpdatePrefs({ ...prefs, systemPopupEnabled: false });
      return;
    }
    const perm = await requestSystemNotificationPermission();
    setPermState(perm);
    if (perm === 'granted') {
      onUpdatePrefs({ ...prefs, enabled: true, systemPopupEnabled: true });
      onNotify?.('Top heads-up notifications enabled!');
    } else if (perm === 'denied') {
      onNotify?.('Notification permission blocked. Enable it in phone Settings.');
    } else {
      onNotify?.('Top in-app banner alerts stay active on this device.');
    }
  };

  const handleTestNotification = async () => {
    const testTitle = 'Neo Prep Test Alert';
    const testBody = 'Top heads-up notifications are working cleanly!';
    onPreviewHeadsUp?.({
      title: testTitle,
      message: testBody,
      category: 'update',
    });
    const fired = await triggerLocalNotificationAsync(testTitle, testBody);
    if (fired) {
      onNotify?.('OS heads-up notification sent!');
    }
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canBroadcast || !userEmail) return;
    setSendError(null);
    if (!title.trim() || !message.trim()) {
      setSendError('Please enter both a title and a message.');
      return;
    }
    setSending(true);
    try {
      await sendBroadcastNotification({
        title,
        message,
        category,
        senderEmail: userEmail,
        actionUrl: actionUrl.trim() || undefined,
      });
      setTitle('');
      setMessage('');
      setActionUrl('');
      setCategory('info');
      onNotify?.('Broadcast notification sent to all users!');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Failed to send notification. Check Firestore rules and try again.';
      setSendError(msg);
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!canBroadcast || !userEmail) return;
    setDeletingId(id);
    try {
      await deleteBroadcastNotification(id, userEmail);
      onNotify?.('Notification deleted.');
    } catch (err) {
      onNotify?.(err instanceof Error ? err.message : 'Could not delete notification.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-10">
      {/* Header */}
      <div className="rounded-3xl border-2 border-b-[5px] border-indigo-200 dark:border-indigo-800/80 bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-indigo-950/40 dark:via-[#15161F] dark:to-sky-950/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-black uppercase tracking-wider">
              <Bell className="w-3.5 h-3.5" />
              <span>Notifications &amp; Alerts</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50">
              Notification Settings
            </h1>
            <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300">
              Manage study alerts, app updates, and live announcements from Neo Prep.
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="px-3.5 py-2 rounded-xl border-2 border-b-[3px] border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[1px]"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark all read ({unreadCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin / Special Broadcaster Panel */}
      {canBroadcast && (
        <form
          onSubmit={handleSendBroadcast}
          className="rounded-3xl border-2 border-b-[5px] border-emerald-300 dark:border-emerald-700/80 bg-white dark:bg-[#15161F] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <Send className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50">
                  Send Notification to All Users
                </h2>
                <p className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                  Sending as {userEmail}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10.5px] font-black uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isSpecialBroadcaster ? 'Special Permission' : 'Admin Access'}</span>
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-black text-zinc-600 dark:text-zinc-300 mb-1">
                Title
              </label>
              <input
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. New Chemistry PageWise Live!"
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-zinc-600 dark:text-zinc-300 mb-1">
                Message
              </label>
              <textarea
                rows={3}
                maxLength={600}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your announcement for all students..."
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['info', 'update', 'exam', 'urgent'] as const).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {CATEGORY_META[cat].label}
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-black text-zinc-600 dark:text-zinc-300 mb-1">
                Optional Link (https://...)
              </label>
              <input
                type="url"
                value={actionUrl}
                onChange={(e) => setActionUrl(e.target.value)}
                placeholder="https://github.com/sahilmahmood109-pixel/Ncerttt/releases/latest"
                className="w-full px-3.5 py-2 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {sendError && (
            <div className="rounded-xl border-2 border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{sendError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 border-b-[4px] border-emerald-600 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white text-sm font-black inline-flex items-center justify-center gap-2 cursor-pointer active:translate-y-[1px] active:border-b-2"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{sending ? 'Sending...' : 'Send to All Users'}</span>
          </button>
        </form>
      )}

      {/* User Notification Preferences */}
      <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-5 space-y-3">
        <h2 className="text-sm font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Your Preferences
        </h2>

        <div className="flex items-center justify-between gap-3 py-2 border-b border-zinc-100 dark:border-zinc-800">
          <div>
            <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">
              In-App Notifications
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Receive live announcements, exam alerts, and update notices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onUpdatePrefs({ ...prefs, enabled: !prefs.enabled })}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-all ${
              prefs.enabled
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-500'
            }`}
          >
            {prefs.enabled ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 py-2 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            {prefs.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-500 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 text-zinc-400 shrink-0" />
            )}
            <div>
              <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">Alert Sound</p>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Play subtle tone when an urgent announcement arrives.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onUpdatePrefs({ ...prefs, soundEnabled: !prefs.soundEnabled })}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-all ${
              prefs.soundEnabled
                ? 'border-sky-500 bg-sky-500 text-white'
                : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-500'
            }`}
          >
            {prefs.soundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 py-2">
          <div>
            <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">
              System Pop-up Alerts
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Status: <span className="font-bold uppercase">{permState}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleSystemPopup}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-all ${
              prefs.systemPopupEnabled && permState === 'granted'
                ? 'border-indigo-500 bg-indigo-500 text-white'
                : 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200'
            }`}
          >
            {prefs.systemPopupEnabled && permState === 'granted' ? 'ON' : 'Enable'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 py-2 border-t border-zinc-100 dark:border-zinc-800">
          <div>
            <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">
              Background Push (FCM)
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {isNativeFcmSupported()
                ? getSavedFcmToken()
                  ? 'Registered for lockscreen alerts when app is closed.'
                  : 'Enable System Pop-up Alerts above to register FCM token.'
                : 'Available inside the Android APK build (requires google-services.json).'}
            </p>
          </div>
          <span
            className={`px-2.5 py-1 rounded-xl text-[10.5px] font-black uppercase tracking-wider shrink-0 ${
              isNativeFcmSupported() && getSavedFcmToken()
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
            }`}
          >
            {isNativeFcmSupported()
              ? getSavedFcmToken()
                ? 'ACTIVE'
                : 'READY'
              : 'APK ONLY'}
          </span>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={handleTestNotification}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:border-indigo-400 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Test Notification</span>
          </button>
        </div>
      </div>

      {/* Offline Study Packs */}
      <OfflineDownloadsCard onNotify={onNotify} />

      {/* Announcements Feed */}
      <div className="space-y-3">
        <h2 className="text-sm font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-1">
          Announcements ({notifications.length})
        </h2>

        {notifications.length === 0 ? (
          <div className="rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-8 text-center space-y-2">
            <Bell className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto" />
            <p className="text-sm font-black text-zinc-700 dark:text-zinc-200">
              No announcements yet
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              New updates and NEET alerts from Neo Prep will appear here automatically.
            </p>
          </div>
        ) : (
          notifications.map((n) => {
            const meta = CATEGORY_META[n.category];
            const isUnread = n.createdAtMs > prefs.lastReadAtMs;
            return (
              <div
                key={n.id}
                className={`rounded-2xl border-2 border-b-[4px] bg-white dark:bg-[#15161F] p-4 space-y-2 ${meta.border}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg text-[10.5px] font-black uppercase tracking-wider ${meta.pill}`}>
                      {meta.label}
                    </span>
                    {isUnread && (
                      <span className="inline-block h-2 w-2 rounded-full bg-rose-500" title="Unread" />
                    )}
                    <span className="text-[11px] font-bold text-zinc-400">
                      {formatTimeAgo(n.createdAtMs)}
                    </span>
                  </div>

                  {canBroadcast && (
                    <button
                      type="button"
                      disabled={deletingId === n.id}
                      onClick={() => handleDelete(n.id)}
                      aria-label="Delete notification"
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50">
                  {n.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                  {n.message}
                </p>

                {n.actionUrl && (
                  <a
                    href={n.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-black hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Link</span>
                  </a>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
