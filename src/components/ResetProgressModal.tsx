import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface ResetProgressModalProps {
  open: boolean;
  isSignedIn: boolean;
  onClose: () => void;
  onConfirmReset: () => void;
}

export const ResetProgressModal: React.FC<ResetProgressModalProps> = ({
  open,
  isSignedIn,
  onClose,
  onConfirmReset,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      cancelBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-progress-title"
            aria-describedby="reset-progress-description"
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] p-6 space-y-4 shadow-2xl"
          >
            <h2
              id="reset-progress-title"
              className="text-[17px] font-black tracking-tight text-zinc-800 dark:text-zinc-50"
            >
              Reset all study progress?
            </h2>
            <p
              id="reset-progress-description"
              className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              {isSignedIn
                ? 'This will clear your synced attempts, performance trends, bookmarks, personal notes, and mistake notebook across all devices for this account. Export a JSON backup first if you want to keep your history.'
                : 'This will clear your attempted answers, performance trends, bookmarks, personal notes, and mistake notebook from this browser. Export a JSON backup first if you want to keep your history.'}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                ref={cancelBtnRef}
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#191B24] text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 active:translate-y-[1px] active:border-b-2 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirmReset}
                className="px-4 py-2 text-xs font-black uppercase tracking-wide rounded-2xl border-2 border-red-600 border-b-[4px] border-b-red-700 bg-red-500 text-white hover:bg-red-400 active:translate-y-[2px] active:border-b-2 cursor-pointer"
              >
                Reset Progress
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
