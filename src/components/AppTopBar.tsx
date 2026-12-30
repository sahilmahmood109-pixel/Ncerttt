import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Loader2, Search, Sun, Moon, BookOpen, User as UserIcon, LogIn, Bell } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AppView } from '../types/app';
import { MOTION_EASE } from './MotionPrimitives';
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
  notifications: 'Notifications & Alerts',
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
  unreadNotificationsCount?: number;
  onOpenNotifications?: () => void;
  onOpenMobileMenu: () => void;
  onRetrySync: () => void;
  onOpenAuthModal: () => void;
  onOpenGlobalSearch: () => void;
  onToggleTheme: () => void;
}

export const AppTopBar: React.FC<AppTopBarProps> = ({
  authUser,
  theme,
  unreadNotificationsCount = 0,
  onOpenNotifications,
  onOpenMobileMenu,
  onOpenAuthModal,
  onOpenGlobalSearch,
  onToggleTheme,
}) => {
  const { medium, hindiLoading, toggleMedium } = useStudyMedium();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const userInitial = (authUser?.displayName || authUser?.email || 'U').trim().charAt(0).toUpperCase();

  return (
    <header className="kyn-app-chrome sticky top-0 z-20 h-[calc(3.75rem+env(safe-area-inset-top,0px))] pt-safe px-3 sm:px-6 lg:px-8 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[#F6F7FB]/98 dark:bg-[#0B0C11]/98 lg:bg-[#F6F7FB]/92 lg:dark:bg-[#0B0C11]/92 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 -ml-1 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 active:scale-95 transition-all cursor-pointer shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 stroke-[2.3]" />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <img
            src="/neo-prep-logo.png"
            alt="Neo Prep logo"
            className="h-6 sm:h-7 w-auto object-contain shrink-0 select-none"
          />
          <span className="text-[18px] sm:text-[19px] font-black tracking-tight bg-gradient-to-r from-[#2E0B5C] via-[#5B21B6] to-[#7C3AED] dark:from-[#E9D5FF] dark:via-[#C4B5FD] dark:to-[#A78BFA] bg-clip-text text-transparent whitespace-nowrap">
            Neo Prep
          </span>
        </div>
      </div>

      {/* Right corner: Notifications bell + Dark/Light mode toggle + circular profile avatar */}
      <div className="flex items-center gap-2 shrink-0">
        {onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={
              unreadNotificationsCount > 0
                ? `Notifications (${unreadNotificationsCount} unread)`
                : 'Notifications & Settings'
            }
            title="Notifications & Settings"
            className="relative w-9 h-9 rounded-full border border-zinc-200/80 dark:border-zinc-700/80 bg-white/80 dark:bg-[#15161F]/80 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-300 dark:hover:border-indigo-600 active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Bell className="w-[17px] h-[17px] stroke-[2.2]" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9.5px] font-black flex items-center justify-center leading-none tabular-nums shadow-xs">
                {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
              </span>
            )}
          </button>
        )}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="w-9 h-9 rounded-full border border-zinc-200/80 dark:border-zinc-700/80 bg-white/80 dark:bg-[#15161F]/80 text-zinc-600 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-300 hover:border-amber-300 dark:hover:border-amber-600 active:scale-95 transition-all flex items-center justify-center shrink-0 cursor-pointer"
        >
          <motion.span
            key={theme}
            initial={{ rotate: -180, opacity: 0.6 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="inline-flex items-center justify-center"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 stroke-[2.3]" />
            ) : (
              <Moon className="w-4 h-4 stroke-[2.3]" />
            )}
          </motion.span>
        </button>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={authUser ? 'Open profile menu' : 'Profile & sign in'}
            aria-expanded={menuOpen}
            className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-zinc-200 dark:ring-zinc-700 hover:ring-violet-400 dark:hover:ring-violet-500 bg-gradient-to-br from-[#2E0B5C] to-[#7C3AED] text-white flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer shrink-0"
          >
            {authUser?.photoURL ? (
              <img
                src={authUser.photoURL}
                alt={authUser.displayName ?? 'Profile'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : authUser ? (
              <span className="text-sm font-black leading-none">{userInitial}</span>
            ) : (
              <UserIcon className="w-4.5 h-4.5 stroke-[2.2]" />
            )}
          </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -4 }}
              transition={{ duration: 0.14, ease: MOTION_EASE }}
              className="absolute right-0 mt-2 w-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14161F] shadow-xl p-2 z-50"
            >
              <div className="px-2.5 py-2 border-b border-zinc-100 dark:border-zinc-800 mb-1">
                <p className="text-xs font-extrabold text-zinc-900 dark:text-zinc-50 truncate">
                  {authUser ? authUser.displayName || 'Student' : 'Guest User'}
                </p>
                {authUser?.email && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    {authUser.email}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleMedium();
                  setMenuOpen(false);
                }}
                className="w-full px-2.5 py-2 rounded-xl text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  {hindiLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5 text-sky-500" />
                  )}
                  <span>Study Medium</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-[10.5px] font-extrabold">
                  {medium === 'hi' ? 'हिंदी' : 'EN'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenGlobalSearch();
                  setMenuOpen(false);
                }}
                className="w-full px-2.5 py-2 rounded-xl text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Search NCERT</span>
                </span>
                <kbd className="px-1.5 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-[10px] font-mono text-zinc-400">
                  ⌘K
                </kbd>
              </button>

              {!authUser && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuthModal();
                    setMenuOpen(false);
                  }}
                  className="mt-1 w-full px-2.5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#2E0B5C] to-[#7C3AED] text-white flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 transition-opacity"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
