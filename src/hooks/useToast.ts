import { useCallback, useEffect, useState } from 'react';

export interface DailyGoalBanner {
  goal: number;
}

export function useToast() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [dailyGoalBanner, setDailyGoalBanner] = useState<DailyGoalBanner | null>(null);

  // Auto-dismiss subtle toast message
  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Auto-dismiss Daily Goal Hit banner cleanly after 4.5s
  useEffect(() => {
    if (!dailyGoalBanner) return;
    const t = window.setTimeout(() => setDailyGoalBanner(null), 4500);
    return () => window.clearTimeout(t);
  }, [dailyGoalBanner]);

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

  return {
    toastMessage,
    setToastMessage,
    dailyGoalBanner,
    setDailyGoalBanner,
    triggerDailyGoalCelebrationIfFirst,
  };
}
