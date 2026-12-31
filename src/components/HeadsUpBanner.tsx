import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, X } from 'lucide-react';
import type { NotificationCategory } from '../types/notifications';

export interface HeadsUpAlertData {
  id: number;
  title: string;
  message: string;
  category?: NotificationCategory;
}

interface HeadsUpBannerProps {
  alert: HeadsUpAlertData | null;
  onOpen: () => void;
  onDismiss: () => void;
}

export const HeadsUpBanner: React.FC<HeadsUpBannerProps> = ({ alert, onOpen, onDismiss }) => (
  <AnimatePresence>
    {alert && (
      <motion.div
        key={alert.id}
        initial={{ opacity: 0, y: -90, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -90, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="fixed left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[420px] top-[calc(env(safe-area-inset-top,0px)+12px)] z-[120] rounded-2xl border-2 border-emerald-400/80 dark:border-emerald-500/70 bg-white/95 dark:bg-[#161822]/95 backdrop-blur-md shadow-[0_14px_38px_rgba(0,0,0,0.22)] p-3.5 flex items-start gap-3"
        role="alert"
        aria-live="assertive"
      >
        <button
          type="button"
          onClick={onOpen}
          className="flex items-start gap-3 flex-1 min-w-0 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Bell className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Neo Prep · Now
              </span>
            </div>
            <p className="text-sm font-black text-zinc-900 dark:text-zinc-50 truncate">
              {alert.title}
            </p>
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300 line-clamp-2 mt-0.5 leading-snug">
              {alert.message}
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    )}
  </AnimatePresence>
);
