import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type {
  AppNotification,
  NotificationCategory,
  NotificationPreferences,
} from '../types/notifications';
import {
  loadNotificationPrefs,
  saveNotificationPrefs,
  subscribeToBroadcastNotifications,
  triggerLocalNotificationAsync,
} from '../utils/notifications';
import { isNativeFcmSupported, registerFcmPush } from '../utils/fcmPush';
import type { HeadsUpAlertData } from '../components/HeadsUpBanner';

interface UseAppNotificationsOptions {
  authUser: User | null;
  onOpenNotifications: () => void;
}

export function useAppNotifications({
  authUser,
  onOpenNotifications,
}: UseAppNotificationsOptions) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferences>(() => loadNotificationPrefs());
  const [headsUpAlert, setHeadsUpAlert] = useState<HeadsUpAlertData | null>(null);
  const headsUpTimerRef = useRef<number | null>(null);
  const notifPrefsRef = useRef(notifPrefs);
  notifPrefsRef.current = notifPrefs;
  const initialNotifLoadRef = useRef(true);
  const seenNotifIdsRef = useRef<Set<string>>(new Set());

  const showHeadsUpAlert = useCallback(
    (alert: { title: string; message: string; category?: NotificationCategory }) => {
      if (headsUpTimerRef.current !== null) {
        window.clearTimeout(headsUpTimerRef.current);
      }
      setHeadsUpAlert({ id: Date.now(), ...alert });
      headsUpTimerRef.current = window.setTimeout(() => {
        setHeadsUpAlert(null);
        headsUpTimerRef.current = null;
      }, 5000);
    },
    []
  );

  const dismissHeadsUpAlert = useCallback(() => {
    if (headsUpTimerRef.current !== null) {
      window.clearTimeout(headsUpTimerRef.current);
      headsUpTimerRef.current = null;
    }
    setHeadsUpAlert(null);
  }, []);

  useEffect(() => {
    return () => {
      if (headsUpTimerRef.current !== null) {
        window.clearTimeout(headsUpTimerRef.current);
      }
    };
  }, []);

  const handleUpdateNotifPrefs = useCallback((next: NotificationPreferences) => {
    setNotifPrefs(next);
    saveNotificationPrefs(next);
  }, []);

  const handleMarkAllNotificationsRead = useCallback(() => {
    const latestMs = notifications.reduce((m, n) => Math.max(m, n.createdAtMs), Date.now());
    const next: NotificationPreferences = { ...notifPrefsRef.current, lastReadAtMs: latestMs };
    setNotifPrefs(next);
    saveNotificationPrefs(next);
  }, [notifications]);

  // Live Firestore broadcast listener
  useEffect(() => {
    const unsub = subscribeToBroadcastNotifications((items) => {
      setNotifications(items);
      if (initialNotifLoadRef.current) {
        initialNotifLoadRef.current = false;
        for (const item of items) seenNotifIdsRef.current.add(item.id);
        return;
      }
      for (const item of items) {
        if (seenNotifIdsRef.current.has(item.id)) continue;
        seenNotifIdsRef.current.add(item.id);
        const p = notifPrefsRef.current;
        if (p.enabled && item.createdAtMs > p.lastReadAtMs) {
          showHeadsUpAlert({
            title: item.title,
            message: item.message,
            category: item.category,
          });
          if (p.systemPopupEnabled) {
            void triggerLocalNotificationAsync(item.title, item.message);
          }
        }
      }
    });
    return unsub;
  }, [showHeadsUpAlert]);

  // Native Android FCM background push registration (no-op on web)
  useEffect(() => {
    if (!isNativeFcmSupported() || !notifPrefs.systemPopupEnabled) return;
    void registerFcmPush({
      userUid: authUser?.uid ?? null,
      userEmail: authUser?.email ?? null,
      onForegroundAlert: showHeadsUpAlert,
      onNotificationTap: onOpenNotifications,
    });
  }, [authUser?.uid, authUser?.email, notifPrefs.systemPopupEnabled, showHeadsUpAlert, onOpenNotifications]);

  const unreadNotificationsCount = useMemo(
    () =>
      notifPrefs.enabled
        ? notifications.filter((n) => n.createdAtMs > notifPrefs.lastReadAtMs).length
        : 0,
    [notifications, notifPrefs.enabled, notifPrefs.lastReadAtMs]
  );

  return {
    notifications,
    notifPrefs,
    headsUpAlert,
    unreadNotificationsCount,
    showHeadsUpAlert,
    dismissHeadsUpAlert,
    handleUpdateNotifPrefs,
    handleMarkAllNotificationsRead,
  };
}
