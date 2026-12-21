import React, { useCallback, useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { triggerHaptic } from '../utils/haptics';

const STORAGE_KEY = 'kyn_reading_font_scale_v1';
const SCALE_STEPS = [0.9, 1, 1.12, 1.24, 1.36] as const;

function loadSavedScale(): number {
  if (typeof window === 'undefined') return 1;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? Number(raw) : NaN;
    if (SCALE_STEPS.some((s) => Math.abs(s - parsed) < 0.005)) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return 1;
}

function applyScaleToRoot(scale: number): void {
  if (typeof document === 'undefined') return;
  document.documentElement.style.setProperty('--reading-scale', String(scale));
}

function applyFocusToRoot(active: boolean): void {
  if (typeof document === 'undefined') return;
  if (active) {
    document.documentElement.setAttribute('data-reading-focus', 'true');
  } else {
    document.documentElement.removeAttribute('data-reading-focus');
  }
}

export interface ReadingFocusBarProps {
  accent?: 'emerald' | 'teal' | 'sky' | 'indigo';
  className?: string;
}

const ACCENT_ACTIVE_MAP = {
  emerald: 'bg-emerald-500 border-emerald-600 text-white hover:bg-emerald-600',
  teal: 'bg-teal-600 border-teal-700 text-white hover:bg-teal-700',
  sky: 'bg-sky-600 border-sky-700 text-white hover:bg-sky-700',
  indigo: 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700',
} as const;

/**
 * Floating compact A- / A+ Reading Font Scale & Distraction-Free Focus/Fullscreen bar
 * for LineWise, Bio Vault, and Short Notes.
 */
export const ReadingFocusBar: React.FC<ReadingFocusBarProps> = ({
  accent = 'emerald',
  className = '',
}) => {
  const [scale, setScale] = useState<number>(() => loadSavedScale());
  const [isFocus, setIsFocus] = useState(false);

  const stepIndex = SCALE_STEPS.findIndex((s) => Math.abs(s - scale) < 0.005);
  const currentIdx = stepIndex >= 0 ? stepIndex : 1;

  useEffect(() => {
    applyScaleToRoot(scale);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(scale));
    } catch {
      // ignore storage errors
    }
  }, [scale]);

  useEffect(() => {
    applyFocusToRoot(isFocus);
    return () => {
      applyFocusToRoot(false);
    };
  }, [isFocus]);

  useEffect(() => {
    if (!isFocus) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFocus(false);
        if (document.fullscreenElement) {
          void document.exitFullscreen?.().catch(() => undefined);
        }
      }
    };
    const onFsChange = () => {
      // Keep focus mode synced if user exits native fullscreen via Esc / gesture
      if (!document.fullscreenElement && isFocus) {
        // Leave in-app distraction-free mode intact if toggled inside an iframe without native fullscreen
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [isFocus]);

  const handleDecrease = useCallback(() => {
    if (currentIdx <= 0) return;
    triggerHaptic(8);
    setScale(SCALE_STEPS[currentIdx - 1]);
  }, [currentIdx]);

  const handleIncrease = useCallback(() => {
    if (currentIdx >= SCALE_STEPS.length - 1) return;
    triggerHaptic(8);
    setScale(SCALE_STEPS[currentIdx + 1]);
  }, [currentIdx]);

  const handleReset = useCallback(() => {
    if (Math.abs(scale - 1) < 0.005) return;
    triggerHaptic(8);
    setScale(1);
  }, [scale]);

  const handleToggleFocus = useCallback(() => {
    triggerHaptic(12);
    setIsFocus((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        if (next) {
          void document.documentElement.requestFullscreen?.().catch(() => undefined);
        } else if (document.fullscreenElement) {
          void document.exitFullscreen?.().catch(() => undefined);
        }
      }
      return next;
    });
  }, []);

  const pct = Math.round(scale * 100);

  return (
    <div
      role="toolbar"
      aria-label="Reading font size and focus mode"
      className={`fixed right-3 sm:right-5 z-30 flex items-center gap-1 p-1 rounded-2xl border-2 border-b-4 border-zinc-200/95 dark:border-zinc-700/90 border-b-zinc-300 dark:border-b-zinc-900 bg-white/95 dark:bg-[#14161F]/95 shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[bottom] duration-200 ${
        isFocus
          ? 'bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]'
          : 'bottom-[calc(4.85rem+env(safe-area-inset-bottom,0px))] lg:bottom-5'
      } ${className}`}
    >
      <button
        type="button"
        onClick={handleDecrease}
        disabled={currentIdx <= 0}
        aria-label="Decrease reading text size"
        title="Smaller text"
        className="h-9 min-w-[36px] px-2 rounded-xl text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:pointer-events-none active:scale-95 transition-all cursor-pointer"
      >
        A-
      </button>

      <button
        type="button"
        onClick={handleReset}
        aria-label={`Reset reading text size (currently ${pct}%)`}
        title="Tap to reset size"
        className="h-9 px-1.5 rounded-lg text-[11px] font-mono font-bold tabular-nums text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer"
      >
        {pct}%
      </button>

      <button
        type="button"
        onClick={handleIncrease}
        disabled={currentIdx >= SCALE_STEPS.length - 1}
        aria-label="Increase reading text size"
        title="Larger text"
        className="h-9 min-w-[36px] px-2 rounded-xl text-sm font-extrabold text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:pointer-events-none active:scale-95 transition-all cursor-pointer"
      >
        A+
      </button>

      <span className="h-5 w-px bg-zinc-200 dark:bg-zinc-700 mx-0.5" aria-hidden="true" />

      <button
        type="button"
        onClick={handleToggleFocus}
        aria-pressed={isFocus}
        aria-label={isFocus ? 'Exit distraction-free focus mode' : 'Enter distraction-free focus mode'}
        title={isFocus ? 'Exit focus (Esc)' : 'Distraction-free fullscreen'}
        className={`h-9 px-2.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer ${
          isFocus
            ? ACCENT_ACTIVE_MAP[accent]
            : 'border-transparent text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
        }`}
      >
        {isFocus ? (
          <>
            <Minimize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit</span>
          </>
        ) : (
          <Maximize2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
};
