import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Loader2,
  CloudOff,
  LogOut,
  LogIn,
  Sun,
  Moon,
  Download,
  Upload,
  RotateCcw,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AppView } from '../types/app';
import { getNavGroups } from '../config/navigation';
import { CATALOG_TOTAL_CHAPTERS } from '../data/catalogMeta';
import { MOTION_EASE, SyncCheckIcon } from './MotionPrimitives';
import { PWAInstallButton } from './PWAInstallButton';

export type NavGroup = ReturnType<typeof getNavGroups>[number];

export interface AppSidebarProps {
  layoutPrefix: 'desktop' | 'mobile';
  navGroups: NavGroup[];
  activeView: AppView;
  previousView: AppView;
  authUser: User | null;
  userInitials: string;
  syncState: 'connecting' | 'syncing' | 'synced' | 'offline' | 'error' | 'local';
  authBusy: boolean;
  authReady: boolean;
  totalAttempted: number;
  totalQuestionsCount: number;
  theme: 'light' | 'dark';
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onNavigate: (view: Exclude<AppView, 'practice'>) => void;
  onCloseMobileMenu: () => void;
  onRetrySync: () => void;
  onSignOut: () => void;
  onOpenAuthModal: () => void;
  onPwaInstalled: () => void;
  onToggleTheme: () => void;
  onExportProgress: () => void;
  onOpenResetModal: () => void;
  onImportFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  layoutPrefix,
  navGroups,
  activeView,
  previousView,
  authUser,
  userInitials,
  syncState,
  authBusy,
  authReady,
  totalAttempted,
  totalQuestionsCount,
  theme,
  fileInputRef,
  onNavigate,
  onCloseMobileMenu,
  onRetrySync,
  onSignOut,
  onOpenAuthModal,
  onPwaInstalled,
  onToggleTheme,
  onExportProgress,
  onOpenResetModal,
  onImportFile,
}) => (
  <div className="flex flex-col h-full">
    {/* Brand Header */}
    <div className="h-16 px-4 flex items-center justify-between border-b-2 border-zinc-200/90 dark:border-zinc-800/90 shrink-0">
      <button
        onClick={() => onNavigate('dashboard')}
        className="flex items-center gap-2.5 text-left cursor-pointer group"
      >
        <img
          src="/neo-prep-logo.png"
          alt="Neo Prep logo"
          className="h-7 w-auto object-contain shrink-0 transition-transform group-active:scale-95 select-none"
        />
        <div className="leading-tight">
          <div className="text-[17px] font-black tracking-tight bg-gradient-to-r from-[#2E0B5C] via-[#5B21B6] to-[#7C3AED] dark:from-[#E9D5FF] dark:via-[#C4B5FD] dark:to-[#A78BFA] bg-clip-text text-transparent whitespace-nowrap">
            Neo Prep
          </div>
          <div className="text-[10.5px] font-extrabold text-violet-700 dark:text-violet-300">
            NEET PCB · {CATALOG_TOTAL_CHAPTERS} Ch.
          </div>
        </div>
      </button>

      <button
        onClick={onCloseMobileMenu}
        className="lg:hidden p-1.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 active:translate-y-[1px] active:border-b-2 cursor-pointer"
        aria-label="Close navigation"
      >
        <X className="w-4 h-4 stroke-[2.5]" />
      </button>
    </div>

    {/* Grouped Main Navigation */}
    <nav className="flex-1 px-3 py-3.5 space-y-4 overflow-y-auto">
      {navGroups.map((group) => (
        <div key={group.groupLabel} className="space-y-1">
          <p className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
            {group.groupLabel}
          </p>
          {group.items.map((item) => {
            const isActive =
              activeView === item.id ||
              (activeView === 'practice' && previousView === item.id);
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative w-full px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer border-2 ${
                  isActive
                    ? 'border-transparent text-emerald-700 dark:text-emerald-300 font-extrabold'
                    : 'border-transparent text-zinc-600 dark:text-zinc-400 font-bold hover:bg-zinc-100/80 dark:hover:bg-[#19191D]/80 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${layoutPrefix}-sidebar-active-bg`}
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-2xl border-2 border-b-[3px] border-emerald-400/90 dark:border-emerald-600/80 border-b-emerald-500 dark:border-b-emerald-800 bg-emerald-50 dark:bg-emerald-950/45"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span
                    className={`relative z-10 text-xs font-mono font-extrabold tabular-nums ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </nav>

    {/* Bottom Account, Progress & Utility Footer */}
    <div className="p-4 border-t-2 border-zinc-200 dark:border-zinc-800/90 space-y-3.5 shrink-0">
      {/* Account & Cross-Device Sync Block */}
      {authUser ? (
        <div className="p-3 rounded-2xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#15161F] space-y-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {authUser.photoURL ? (
              <img
                src={authUser.photoURL}
                alt={authUser.displayName ?? 'Profile'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border-2 border-emerald-300 dark:border-emerald-700 object-cover shrink-0"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-emerald-500 border-b-2 border-emerald-700 text-white text-[11px] font-black flex items-center justify-center shrink-0">
                {userInitials}
              </span>
            )}
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                {authUser.displayName || 'Student'}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                {authUser.email}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1.5 border-t border-zinc-200/70 dark:border-zinc-800/80 text-[11px]">
            <AnimatePresence mode="wait" initial={false}>
              {syncState === 'syncing' || syncState === 'connecting' ? (
                <motion.span
                  key="syncing"
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400"
                >
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Syncing...</span>
                </motion.span>
              ) : syncState === 'offline' ? (
                <motion.button
                  key="offline"
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.14 }}
                  type="button"
                  onClick={onRetrySync}
                  className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  title="Retry cloud sync"
                >
                  <CloudOff className="w-3 h-3 text-amber-500" />
                  <span>Offline · Retry</span>
                </motion.button>
              ) : syncState === 'error' ? (
                <motion.span
                  key="error"
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400"
                >
                  <CloudOff className="w-3 h-3 text-amber-500" />
                  <span>Sync paused</span>
                </motion.span>
              ) : syncState === 'local' ? (
                <motion.span
                  key="local"
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400"
                >
                  <CloudOff className="w-3 h-3 text-amber-500" />
                  <span>Local mode</span>
                </motion.span>
              ) : (
                <motion.span
                  key="synced"
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -2 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"
                >
                  <SyncCheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Cloud synced</span>
                </motion.span>
              )}
            </AnimatePresence>

            <button
              onClick={onSignOut}
              disabled={authBusy}
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <button
            onClick={onOpenAuthModal}
            disabled={authBusy || !authReady}
            className="w-full px-3 py-2.5 rounded-2xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 text-xs font-black uppercase tracking-wide text-white transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            {authBusy ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
            )}
            <span>Sign in / Sync</span>
          </button>
          <p className="text-[11px] font-bold text-center text-zinc-400 dark:text-zinc-500">
            Sync progress across devices
          </p>
        </div>
      )}

      <PWAInstallButton variant="sidebar" onInstalled={onPwaInstalled} />

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400">
          <span className="uppercase tracking-wider">Syllabus Progress</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            {totalAttempted}/{totalQuestionsCount}
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 p-0.5 overflow-hidden">
          <div
            className="relative h-full rounded-full bg-emerald-500 transition-all duration-300 overflow-hidden"
            style={{
              width: `${Math.min(
                100,
                (totalAttempted / totalQuestionsCount) * 100
              )}%`,
            }}
          >
            <span
              aria-hidden="true"
              className="absolute top-[1.5px] left-1 right-1 h-[2.5px] rounded-full bg-white/40"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 pt-1">
        <button
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
        >
          <motion.span
            key={theme}
            initial={{ rotate: -180, opacity: 0.6 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="inline-flex items-center justify-center"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.span>
        </button>

        <button
          onClick={onExportProgress}
          title="Export Progress Backup (JSON)"
          className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          title="Import Progress Backup (JSON)"
          className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
        >
          <Upload className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenResetModal}
          title="Reset All Progress"
          className="p-2 rounded-xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#151519] text-zinc-600 dark:text-zinc-400 hover:text-red-500 hover:border-red-500/40 active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        onChange={onImportFile}
        className="hidden"
      />
    </div>
  </div>
);
