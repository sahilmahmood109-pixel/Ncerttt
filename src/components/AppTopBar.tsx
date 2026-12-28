import React from 'react';
import { motion } from 'motion/react';
import { Menu, Loader2, CloudOff, Search, Sun, Moon, BookOpen } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AppView } from '../types/app';
import { MOTION_EASE, SyncCheckIcon } from './MotionPrimitives';
import { useStudyMedium } from '../context/MediumContext';

export const TOP_BAR_TITLES: Record<AppView, string> = {
  dashboard: 'Dashboard',
  analysis: 'Performance Analysis',
  chapters: 'Chapters',
  'study-path': 'Study Path',
  pagewise: 'NCERT PageWise',
  crux: 'NCERT Crux',
  'organic-lab': 'Organic Lab',
  'bio-lab': 'Bio Lab',
  'bio-vault': 'Bio Master Vault',
  'inorganic-vault': 'Inorganic Master Vault',
  notes: 'Short Notes (PCB)',
  revision: 'Flashcards',
  pyq: 'NEET PYQs (37 Years)',
  builder: 'Mock Test Builder',
  'my-tests': 'My Tests',
  mistakes: 'Mistake Notebook',
  'ai-notes': 'AI Mistake Analysis',
  'my-notes': 'My Notes & Whiteboards',
  bookmarks: 'Bookmarks',
  'admin-add-questions': 'Admin · Add Questions',
  'admin-users': 'Admin · Registered Users',
  'admin-reports': 'Admin · Question Reports',
  'admin-api': 'Admin · Gemini API Limits',
  practice: 'Practice Session',
};

export interface AppTopBarProps {
  activeView: AppView;
  neetDaysLeft: number;
  syncState: 'connecting' | 'syncing' | 'synced' | 'offline' | 'error' | 'local';
  authUser: User | null;
  theme: 'light' | 'dark';
  onOpenMobileMenu: () => void;
  onRetrySync: () => void;
  onOpenAuthModal: () => void;
  onOpenGlobalSearch: () => void;
  onToggleTheme: () => void;
}

export const AppTopBar: React.FC<AppTopBarProps> = ({
  activeView,
  neetDaysLeft,
  syncState,
  authUser,
  theme,
  onOpenMobileMenu,
  onRetrySync,
  onOpenAuthModal,
  onOpenGlobalSearch,
  onToggleTheme,
}) => {
  const topBarTitle = TOP_BAR_TITLES[activeView] ?? 'Practice Session';
  const { medium, hindiLoading, toggleMedium } = useStudyMedium();

  return (
    <header className="kyn-app-chrome sticky top-0 z-20 h-[calc(3.75rem+env(safe-area-inset-top,0px))] pt-safe px-3 sm:px-6 lg:px-8 border-b-2 border-zinc-200/90 dark:border-zinc-800/90 bg-[#F6F7FB]/98 dark:bg-[#0B0C11]/98 lg:bg-[#F6F7FB]/92 lg:dark:bg-[#0B0C11]/92 flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 -ml-1 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 stroke-[2.4]" />
        </button>
        <div className="flex items-center gap-2 shrink-0">
          <img
            src="/neo-prep-logo.png"
            alt="Neo Prep logo"
            className="h-6 sm:h-7 w-auto object-contain shrink-0 select-none"
          />
          <span className="text-[16px] sm:text-[18px] font-black tracking-tight bg-gradient-to-r from-[#1B3A8A] via-[#0B6CD9] to-[#06B6D4] dark:from-[#60A5FA] dark:via-[#38BDF8] dark:to-[#22D3EE] bg-clip-text text-transparent whitespace-nowrap">
            Neo Prep
          </span>
        </div>
        {activeView !== 'dashboard' && (
          <>
            <span className="hidden md:inline-block w-px h-4 bg-zinc-300 dark:bg-zinc-700 shrink-0" />
            <span className="hidden md:inline text-[13.5px] font-extrabold tracking-tight text-zinc-600 dark:text-zinc-300 truncate">
              {topBarTitle}
            </span>
          </>
        )}
        <span
          title="Days remaining to NEET UG"
          className="hidden sm:inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-xl text-[11px] sm:text-[11.5px] font-extrabold border-2 border-b-[3px] border-emerald-300 dark:border-emerald-700/80 border-b-emerald-400 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 whitespace-nowrap shrink-0"
        >
          <span className="font-mono font-black tabular-nums">{neetDaysLeft}d</span>
          <span className="hidden md:inline font-sans opacity-90">to NEET</span>
        </span>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {authUser && (
          <button
            type="button"
            onClick={toggleMedium}
            title={
              medium === 'hi'
                ? 'Hindi Medium active · Tap to switch to English Medium'
                : 'English Medium active · Tap to switch to Hindi Medium'
            }
            aria-label="Switch Study Medium"
            className={`h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] text-[11px] font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all ${
              medium === 'hi'
                ? 'border-sky-400 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-700 dark:text-zinc-200 hover:border-sky-400'
            }`}
          >
            {hindiLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{medium === 'hi' ? 'हिंदी' : 'EN'}</span>
          </button>
        )}

        {syncState === 'syncing' || syncState === 'connecting' ? (
          <span
            role="status"
            title="Syncing progress to cloud"
            className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-500 dark:text-zinc-400 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            <span className="hidden sm:inline">Syncing</span>
          </span>
        ) : syncState === 'offline' ? (
          <button
            type="button"
            onClick={onRetrySync}
            title="Offline · Tap to retry cloud sync"
            className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
          >
            <CloudOff className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Offline</span>
          </button>
        ) : syncState === 'error' ? (
          <button
            type="button"
            onClick={onRetrySync}
            title="Cloud sync paused · Tap to retry"
            className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
          >
            <CloudOff className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Sync paused</span>
          </button>
        ) : !authUser || syncState === 'local' ? (
          <button
            type="button"
            onClick={onOpenAuthModal}
            title="Local mode · Sign in to sync across devices"
            className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:border-amber-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:translate-y-[1px] active:border-b-2 transition-all"
          >
            <CloudOff className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="hidden sm:inline">Local</span>
          </button>
        ) : (
          <span
            role="status"
            title="Progress synced to cloud"
            className="h-9 px-2 sm:px-2.5 rounded-xl border-2 border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <SyncCheckIcon className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="hidden sm:inline">Synced</span>
          </span>
        )}

        <button
          type="button"
          onClick={onOpenGlobalSearch}
          aria-label="Search NCERT"
          className="h-9 px-2.5 sm:px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-400 dark:hover:border-emerald-500 active:translate-y-[1px] active:border-b-2 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
          <span className="hidden sm:inline font-sans">Search</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono font-extrabold tabular-nums rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="h-9 w-9 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#15161F] text-zinc-600 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-300 dark:hover:border-amber-600 active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center shrink-0 cursor-pointer"
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <motion.span
            key={theme}
            initial={{ rotate: -180, opacity: 0.6 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="inline-flex items-center justify-center"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 stroke-[2.4]" />
            ) : (
              <Moon className="w-4 h-4 stroke-[2.4]" />
            )}
          </motion.span>
        </button>
      </div>
    </header>
  );
};
