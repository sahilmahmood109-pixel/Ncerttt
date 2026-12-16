import { useEffect, useId, useRef } from 'react';
import type { AppView } from '../types/app';

const LAYER_GUARD_KEY = '__kynLayerGuard';
const ROOT_BASE_KEY = '__kynRootBase';
const ROOT_GUARD_KEY = '__kynRootGuard';
const EXIT_CONFIRM_WINDOW_MS = 2200;

interface BackLayerEntry {
  id: string;
  onBack: () => boolean | void;
}

interface RootBackConfig {
  isReady: boolean;
  activeView: AppView;
  onNavigateDashboardReplace: () => void;
  onExitPrompt: (message: string) => void;
}

declare global {
  interface Window {
    __kynHandleHardwareBack?: () => 'handled' | 'exit';
  }
}

const activeLayers: BackLayerEntry[] = [];
let syncTimer: number | null = null;
let ignoreNextPopCount = 0;

function readHistoryState(): Record<string, unknown> {
  if (typeof window === 'undefined') return {};
  const st = window.history.state;
  return st && typeof st === 'object' ? (st as Record<string, unknown>) : {};
}

function pushGuardEntry(key: typeof LAYER_GUARD_KEY | typeof ROOT_GUARD_KEY): void {
  if (typeof window === 'undefined') return;
  const base = readHistoryState();
  const nextState: Record<string, unknown> = {
    ...base,
    [key]: true,
  };
  if (key === LAYER_GUARD_KEY) {
    delete nextState[ROOT_BASE_KEY];
  } else {
    delete nextState[ROOT_BASE_KEY];
    delete nextState[LAYER_GUARD_KEY];
  }
  try {
    window.history.pushState(nextState, '', window.location.href);
  } catch {
    // Ignore history quota / restriction errors in restricted frames
  }
}

function tagRootBaseEntry(): void {
  if (typeof window === 'undefined') return;
  const base = readHistoryState();
  if (base[ROOT_BASE_KEY] === true) return;
  const nextState: Record<string, unknown> = {
    ...base,
    [ROOT_BASE_KEY]: true,
  };
  delete nextState[ROOT_GUARD_KEY];
  delete nextState[LAYER_GUARD_KEY];
  try {
    window.history.replaceState(nextState, '', window.location.href);
  } catch {
    // Ignore restricted frame errors
  }
}

function syncLayerGuardNow(): void {
  if (typeof window === 'undefined') return;
  const state = readHistoryState();

  if (activeLayers.length > 0) {
    if (state[LAYER_GUARD_KEY] !== true) {
      pushGuardEntry(LAYER_GUARD_KEY);
    }
    return;
  }

  if (state[LAYER_GUARD_KEY] === true) {
    ignoreNextPopCount += 1;
    window.history.back();
  }
}

function scheduleLayerGuardSync(): void {
  if (typeof window === 'undefined') return;
  if (syncTimer !== null) {
    window.clearTimeout(syncTimer);
  }
  syncTimer = window.setTimeout(() => {
    syncTimer = null;
    syncLayerGuardNow();
  }, 0);
}

function registerBackLayer(id: string, onBack: () => boolean | void): void {
  const existingIdx = activeLayers.findIndex((entry) => entry.id === id);
  if (existingIdx !== -1) {
    activeLayers.splice(existingIdx, 1);
  }
  activeLayers.push({ id, onBack });
  // Push synchronously when opening so fast consecutive Back taps never slip past
  if (typeof window !== 'undefined' && readHistoryState()[LAYER_GUARD_KEY] !== true) {
    pushGuardEntry(LAYER_GUARD_KEY);
  }
}

function unregisterBackLayer(id: string): void {
  const existingIdx = activeLayers.findIndex((entry) => entry.id === id);
  if (existingIdx !== -1) {
    activeLayers.splice(existingIdx, 1);
    scheduleLayerGuardSync();
  }
}

export function clearAllBackLayersSync(): boolean {
  if (typeof window === 'undefined') return false;
  activeLayers.length = 0;
  if (syncTimer !== null) {
    window.clearTimeout(syncTimer);
    syncTimer = null;
  }
  return readHistoryState()[LAYER_GUARD_KEY] === true;
}

/**
 * Registers an overlay, drawer, modal, fullscreen viewer, or sub-screen with
 * the global LIFO back stack so hardware/browser Back closes the topmost UI
 * layer before navigating routes.
 */
export function useBackButtonLayer(active: boolean, onBack: () => boolean | void): void {
  const id = useId();
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    if (!active) return;
    registerBackLayer(id, () => onBackRef.current());
    return () => {
      unregisterBackLayer(id);
    };
  }, [active, id]);
}

function hasBrowserUserActivation(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive?: boolean } }).userActivation;
  return Boolean(ua?.hasBeenActive);
}

/**
 * Installs a root history sentinel + double-back-to-exit confirmation and exposes
 * window.__kynHandleHardwareBack for Capacitor Android MainActivity.
 */
export function useRootBackNavigation({
  isReady,
  activeView,
  onNavigateDashboardReplace,
  onExitPrompt,
}: RootBackConfig): void {
  const activeViewRef = useRef<AppView>(activeView);
  activeViewRef.current = activeView;

  const onNavigateDashboardReplaceRef = useRef(onNavigateDashboardReplace);
  onNavigateDashboardReplaceRef.current = onNavigateDashboardReplace;

  const onExitPromptRef = useRef(onExitPrompt);
  onExitPromptRef.current = onExitPrompt;

  const rootAnchoredRef = useRef(false);
  const exitArmedUntilRef = useRef(0);
  const exitRearmTimerRef = useRef<number | null>(null);

  const clearExitConfirmState = () => {
    exitArmedUntilRef.current = 0;
    if (exitRearmTimerRef.current !== null) {
      window.clearTimeout(exitRearmTimerRef.current);
      exitRearmTimerRef.current = null;
    }
  };

  // Anchor the initial history entry as root once initial route redirect settles
  useEffect(() => {
    if (!isReady || rootAnchoredRef.current) return;
    rootAnchoredRef.current = true;

    const state = readHistoryState();
    const idx = typeof state.idx === 'number' ? state.idx : 0;

    if (idx === 0 && state[ROOT_BASE_KEY] !== true && state[ROOT_GUARD_KEY] !== true) {
      tagRootBaseEntry();
      if (hasBrowserUserActivation()) {
        pushGuardEntry(ROOT_GUARD_KEY);
      }
    }
  }, [isReady]);

  // Global capture listeners: arm root guard under real user activation & intercept popstate
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ensureRootGuardOnUserInteraction = () => {
      if (!rootAnchoredRef.current) return;

      // Cancel pending double-back exit countdown and re-arm guard before any click/nav executes
      if (exitArmedUntilRef.current > 0 || exitRearmTimerRef.current !== null) {
        clearExitConfirmState();
      }

      if (activeLayers.length > 0) return;

      const state = readHistoryState();
      if (state[ROOT_BASE_KEY] === true) {
        pushGuardEntry(ROOT_GUARD_KEY);
      }
    };

    const reAnchorDashboardAsRoot = () => {
      onNavigateDashboardReplaceRef.current();
      window.setTimeout(() => {
        tagRootBaseEntry();
        if (hasBrowserUserActivation()) {
          pushGuardEntry(ROOT_GUARD_KEY);
        }
      }, 0);
    };

    const handlePopState = (e: PopStateEvent) => {
      if (ignoreNextPopCount > 0) {
        ignoreNextPopCount -= 1;
        e.stopImmediatePropagation();
        return;
      }

      // 1) Topmost active modal / drawer / fullscreen / sub-screen
      if (activeLayers.length > 0) {
        e.stopImmediatePropagation();
        const top = activeLayers[activeLayers.length - 1];
        if (top && top.onBack() !== false) {
          const idx = activeLayers.lastIndexOf(top);
          if (idx !== -1) activeLayers.splice(idx, 1);
        }
        scheduleLayerGuardSync();
        return;
      }

      const state = readHistoryState();

      // 2) Skip any stale layer guard left behind by a simultaneous close + navigation
      if (state[LAYER_GUARD_KEY] === true) {
        e.stopImmediatePropagation();
        window.history.back();
        return;
      }

      // 3) Reached the root sentinel of the app
      if (state[ROOT_BASE_KEY] === true) {
        if (activeViewRef.current !== 'dashboard') {
          // Deep-linked onto another screen -> step back to Dashboard instead of closing
          e.stopImmediatePropagation();
          clearExitConfirmState();
          reAnchorDashboardAsRoot();
          return;
        }

        // Already at Dashboard root: first back shows prompt and leaves us at base entry for 2.2s
        e.stopImmediatePropagation();
        clearExitConfirmState();
        exitArmedUntilRef.current = Date.now() + EXIT_CONFIRM_WINDOW_MS;
        onExitPromptRef.current('Press back again to exit');

        exitRearmTimerRef.current = window.setTimeout(() => {
          exitRearmTimerRef.current = null;
          exitArmedUntilRef.current = 0;
          if (
            activeLayers.length === 0 &&
            readHistoryState()[ROOT_BASE_KEY] === true
          ) {
            pushGuardEntry(ROOT_GUARD_KEY);
          }
        }, EXIT_CONFIRM_WINDOW_MS);
      }
    };

    // Expose direct hardware-back hook for Capacitor Android MainActivity
    window.__kynHandleHardwareBack = () => {
      if (activeLayers.length > 0) {
        const top = activeLayers[activeLayers.length - 1];
        if (top && top.onBack() !== false) {
          const idx = activeLayers.lastIndexOf(top);
          if (idx !== -1) activeLayers.splice(idx, 1);
        }
        scheduleLayerGuardSync();
        return 'handled';
      }

      const state = readHistoryState();
      const idx = typeof state.idx === 'number' ? state.idx : 0;
      const atGuardOrBase =
        state[ROOT_GUARD_KEY] === true || state[ROOT_BASE_KEY] === true;

      if (!atGuardOrBase && idx > 0) {
        clearExitConfirmState();
        window.history.back();
        return 'handled';
      }

      if (activeViewRef.current !== 'dashboard') {
        clearExitConfirmState();
        reAnchorDashboardAsRoot();
        return 'handled';
      }

      const now = Date.now();
      if (now < exitArmedUntilRef.current) {
        clearExitConfirmState();
        return 'exit';
      }

      clearExitConfirmState();
      exitArmedUntilRef.current = now + EXIT_CONFIRM_WINDOW_MS;
      onExitPromptRef.current('Press back again to exit');
      exitRearmTimerRef.current = window.setTimeout(() => {
        exitRearmTimerRef.current = null;
        exitArmedUntilRef.current = 0;
      }, EXIT_CONFIRM_WINDOW_MS);
      return 'handled';
    };

    window.addEventListener('pointerup', ensureRootGuardOnUserInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('click', ensureRootGuardOnUserInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', ensureRootGuardOnUserInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('popstate', handlePopState, { capture: true });

    return () => {
      clearExitConfirmState();
      delete window.__kynHandleHardwareBack;
      window.removeEventListener('pointerup', ensureRootGuardOnUserInteraction, {
        capture: true,
      });
      window.removeEventListener('click', ensureRootGuardOnUserInteraction, {
        capture: true,
      });
      window.removeEventListener('keydown', ensureRootGuardOnUserInteraction, {
        capture: true,
      });
      window.removeEventListener('popstate', handlePopState, { capture: true });
    };
  }, []);
}
