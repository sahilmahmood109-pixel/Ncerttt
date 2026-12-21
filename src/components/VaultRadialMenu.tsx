import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import vaultCenterIcon from '../assets/images/vault_center_icon_1797789647495.jpg';
import { triggerHaptic } from '../utils/haptics';
import type { AppView } from '../types/app';

export type VaultTargetView = Exclude<AppView, 'practice'>;

export const VAULT_MENU_VIEW_IDS: ReadonlySet<AppView> = new Set<AppView>([
  'organic-lab',
  'bio-lab',
  'bio-vault',
  'inorganic-vault',
  'linewise',
]);

/* ============================================================================
 * POLISHED FULL-CIRCLE-NATIVE VECTOR ICONS (no squircle-in-circle boxing)
 * Clean silhouettes, balanced strokes, crisp in both Light & Dark themes.
 * ============================================================================ */

const VaultOrganicIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vr-org-liq" x1="10" y1="22" x2="28" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2DD4BF" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    {/* Subtle floating benzene ring */}
    <polygon
      points="31,7.5 35.2,9.9 35.2,14.8 31,17.2 26.8,14.8 26.8,9.9"
      fill="#CCFBF1"
      fillOpacity="0.85"
      stroke="#0D9488"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="31" cy="12.4" r="1.9" stroke="#0F766E" strokeWidth="1.2" />
    {/* Erlenmeyer flask glass */}
    <path
      d="M13.5 9.5h8.5M15 9.5v6.8l-6.4 11.4A3.1 3.1 0 0 0 11.3 32.3h12.9a3.1 3.1 0 0 0 2.7-4.6l-6.4-11.4V9.5"
      fill="#FFFFFF"
      stroke="#0F766E"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Luminous teal liquid */}
    <path
      d="M12.2 23.8c2.2-1.1 4.2 1 6.4 0 2-.9 3.7-.3 5.5.2l1.8 3.2a2 2 0 0 1-1.7 3H11.3a2 2 0 0 1-1.7-3l2.6-3.4Z"
      fill="url(#vr-org-liq)"
    />
    {/* Bubbles & glass specular */}
    <path d="M13.2 21.8l2.5-4.4" stroke="#99F6E4" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="15.4" cy="27.4" r="1.4" fill="#ECFDF5" />
    <circle cx="20.4" cy="26.1" r="1.1" fill="#A7F3D0" />
    <circle cx="17.8" cy="19.6" r="1.2" fill="#14B8A6" />
  </svg>
);

const VaultBioLabIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vr-bio-beam" x1="17" y1="26" x2="17" y2="17" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#34D399" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    {/* Subtle optical glow */}
    <polygon points="12.5,27 20.5,27 21.8,20.5 11.2,20.5" fill="url(#vr-bio-beam)" />
    {/* Microscope base */}
    <path d="M8.5 31h20.5a1.6 1.6 0 0 1 0 3.2H8.5a1.6 1.6 0 0 1 0-3.2Z" fill="#065F46" />
    {/* Smooth curved arm */}
    <path
      d="M23.2 31c4.4-3.6 4.4-11.2-1.2-16"
      stroke="#059669"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Stage & glowing slide */}
    <line x1="10" y1="26.2" x2="23.2" y2="26.2" stroke="#064E3B" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="12.6" y="23.6" width="8.2" height="2.4" rx="1" fill="#10B981" />
    {/* Body tube + eyepiece + objective */}
    <g transform="rotate(-18 18 15)">
      <rect x="15.4" y="8" width="5.4" height="12.5" rx="1.8" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.9" />
      <rect x="14.2" y="6.3" width="7.8" height="2.7" rx="1.2" fill="#059669" />
      <rect x="16.6" y="20.4" width="3" height="3.2" rx="0.9" fill="#10B981" />
    </g>
    {/* Focus wheel */}
    <circle cx="25.6" cy="24.2" r="3" fill="#FFFFFF" stroke="#047857" strokeWidth="1.8" />
    <circle cx="25.6" cy="24.2" r="1.2" fill="#10B981" />
  </svg>
);

const VaultBioVaultIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vr-bv-frame" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="vr-bv-gold" x1="14" y1="14" x2="26" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Safe feet */}
    <rect x="11" y="31.5" width="4.2" height="3" rx="1.2" fill="#065F46" />
    <rect x="24.8" y="31.5" width="4.2" height="3" rx="1.2" fill="#065F46" />
    {/* Safe outer body */}
    <rect x="7" y="7" width="26" height="25.5" rx="6.5" fill="url(#vr-bv-frame)" />
    {/* Crisp cream inner door */}
    <rect x="10.4" y="10.4" width="19.2" height="18.7" rx="4.2" fill="#FFFBEB" />
    {/* Hinges */}
    <rect x="8.8" y="13.5" width="2.8" height="3.8" rx="1" fill="#F59E0B" />
    <rect x="8.8" y="22.2" width="2.8" height="3.8" rx="1" fill="#F59E0B" />
    {/* Golden dial ring */}
    <circle cx="20.4" cy="19.8" r="6.4" fill="url(#vr-bv-gold)" />
    <circle cx="20.4" cy="19.8" r="4.5" fill="#ECFDF5" />
    {/* Crisp botanical leaf emblem */}
    <path
      d="M23 16.8c-3.4 0-5.4 1.9-5.4 5 0 .3.1.6.1.6s.3.1.7.1c3.1 0 4.6-2.4 4.6-5.7Z"
      fill="#10B981"
      stroke="#047857"
      strokeWidth="1"
    />
    <path d="M17.8 22.3l2.9-2.9" stroke="#064E3B" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const VaultInorganicIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vr-in-core" x1="12" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    {/* Crisp crystal hexagon ring */}
    <polygon
      points="20,8 30.4,14 30.4,26 20,32 9.6,26 9.6,14"
      fill="#E0F2FE"
      fillOpacity="0.85"
      stroke="#0284C7"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    {/* Inner coordination bonds */}
    <path
      d="M20 8v5.5M30.4 14l-4.8 2.8M30.4 26l-4.8-2.8M20 32v-5.5M9.6 26l4.8-2.8M9.6 14l4.8 2.8"
      stroke="#38BDF8"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Central glowing orbital ring */}
    <circle cx="20" cy="20" r="6" fill="#FFFFFF" stroke="url(#vr-in-core)" strokeWidth="2.2" />
    <circle cx="20" cy="20" r="2.2" fill="#0369A1" />
    {/* Vertex atom spheres */}
    <circle cx="20" cy="8" r="2.8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.3" />
    <circle cx="30.4" cy="14" r="2.6" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.3" />
    <circle cx="30.4" cy="26" r="2.6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.3" />
    <circle cx="20" cy="32" r="2.8" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.3" />
    <circle cx="9.6" cy="26" r="2.6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.3" />
    <circle cx="9.6" cy="14" r="2.6" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.3" />
  </svg>
);

const VaultLineWiseIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vr-lw-iris" x1="19" y1="20" x2="29" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    {/* Crisp NCERT page sheet */}
    <rect
      x="7.5"
      y="7.5"
      width="20.5"
      height="24.5"
      rx="4"
      fill="#FFFFFF"
      stroke="#059669"
      strokeWidth="2"
    />
    {/* Line highlight strip */}
    <path d="M11.5 13h10.5" stroke="#94A3B8" strokeWidth="1.9" strokeLinecap="round" />
    <rect x="11" y="16.5" width="13.5" height="4.4" rx="2" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.1" />
    <path d="M11.5 24.5h6.5" stroke="#CBD5E1" strokeWidth="1.9" strokeLinecap="round" />
    {/* Crisp reveal eye lens */}
    <path
      d="M14.2 27.6c2.3-4.1 5.8-6 10.1-6s7.8 1.9 10.1 6c-2.3 4.1-5.8 6-10.1 6s-7.8-1.9-10.1-6Z"
      fill="#FFFFFF"
      stroke="#059669"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="24.3" cy="27.6" r="4" fill="url(#vr-lw-iris)" />
    <circle cx="24.3" cy="27.6" r="1.6" fill="#064E3B" />
    <circle cx="25.5" cy="26.4" r="1" fill="#FFFFFF" />
  </svg>
);

export const VaultSafeIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="16" rx="4" />
    <circle cx="12" cy="12" r="3.6" />
    <path d="M12 8.4V12l2.1 1.6" />
  </svg>
);

interface ArcItem {
  id: VaultTargetView;
  label: string;
  icon: React.ReactNode;
  x: number;
  y: number;
  surfaceClass: string;
  activeRingClass: string;
}

const ARC_ITEMS: ArcItem[] = [
  {
    id: 'organic-lab',
    label: 'Organic',
    icon: <VaultOrganicIcon className="w-8 h-8" />,
    x: -134,
    y: -44,
    surfaceClass:
      'bg-gradient-to-b from-white to-teal-50/70 dark:from-[#1E222E] dark:to-[#162326] border-teal-200/90 dark:border-teal-700/70 border-b-teal-300 dark:border-b-teal-900',
    activeRingClass: 'border-teal-500 border-b-teal-700 ring-2 ring-teal-400/50',
  },
  {
    id: 'bio-lab',
    label: 'Bio Lab',
    icon: <VaultBioLabIcon className="w-8 h-8" />,
    x: -82,
    y: -134,
    surfaceClass:
      'bg-gradient-to-b from-white to-emerald-50/70 dark:from-[#1E222E] dark:to-[#142420] border-emerald-200/90 dark:border-emerald-700/70 border-b-emerald-300 dark:border-b-emerald-900',
    activeRingClass: 'border-emerald-500 border-b-emerald-700 ring-2 ring-emerald-400/50',
  },
  {
    id: 'bio-vault',
    label: 'Bio Vault',
    icon: <VaultBioVaultIcon className="w-8 h-8" />,
    x: 0,
    y: -188,
    surfaceClass:
      'bg-gradient-to-b from-white to-emerald-50/70 dark:from-[#1E222E] dark:to-[#142420] border-emerald-200/90 dark:border-emerald-700/70 border-b-emerald-300 dark:border-b-emerald-900',
    activeRingClass: 'border-emerald-500 border-b-emerald-700 ring-2 ring-emerald-400/50',
  },
  {
    id: 'inorganic-vault',
    label: 'Inorganic',
    icon: <VaultInorganicIcon className="w-8 h-8" />,
    x: 82,
    y: -134,
    surfaceClass:
      'bg-gradient-to-b from-white to-sky-50/70 dark:from-[#1E222E] dark:to-[#15202A] border-sky-200/90 dark:border-sky-700/70 border-b-sky-300 dark:border-b-sky-900',
    activeRingClass: 'border-sky-500 border-b-sky-700 ring-2 ring-sky-400/50',
  },
  {
    id: 'linewise',
    label: 'LineWise',
    icon: <VaultLineWiseIcon className="w-8 h-8" />,
    x: 134,
    y: -44,
    surfaceClass:
      'bg-gradient-to-b from-white to-emerald-50/70 dark:from-[#1E222E] dark:to-[#142420] border-emerald-200/90 dark:border-emerald-700/70 border-b-emerald-300 dark:border-b-emerald-900',
    activeRingClass: 'border-emerald-500 border-b-emerald-700 ring-2 ring-emerald-400/50',
  },
];

export interface VaultRadialOverlayProps {
  open: boolean;
  activeView: AppView;
  onClose: () => void;
  onSelect: (view: VaultTargetView) => void;
}

/**
 * Clean, silky-smooth radial arc popup anchored above the mobile bottom nav bar's center Vault button.
 * Uses a constant backdrop-blur layer with opacity-only animation for smooth 60fps mobile frosted blur.
 */
export const VaultRadialOverlay: React.FC<VaultRadialOverlayProps> = ({
  open,
  activeView,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="kyn-vault-overlay lg:hidden fixed inset-0 z-40 pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Study Mode Vault"
        >
          {/* Smooth frosted glass backdrop: constant backdrop-blur animated strictly via GPU opacity */}
          <motion.button
            type="button"
            aria-label="Close Vault menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/28 dark:bg-black/55 backdrop-blur-[8px] will-change-[opacity] cursor-pointer"
          />

          {/* Radial anchor centered cleanly above the raised Vault button */}
          <div className="pointer-events-none fixed left-1/2 bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] -translate-x-1/2 w-[360px] max-w-[100vw] h-[264px] flex items-end justify-center overflow-visible">
            {ARC_ITEMS.map((item, idx) => {
              const isActive = activeView === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic(10);
                    onSelect(item.id);
                  }}
                  initial={{ opacity: 0, x: 0, y: 18, scale: 0.35 }}
                  animate={{ opacity: 1, x: item.x, y: item.y, scale: 1 }}
                  exit={{ opacity: 0, x: 0, y: 18, scale: 0.35 }}
                  transition={{
                    type: 'spring',
                    stiffness: 460,
                    damping: 28,
                    mass: 0.85,
                    delay: idx * 0.022,
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={item.label}
                  className="pointer-events-auto transform-gpu will-change-transform absolute bottom-0 left-1/2 -ml-[27px] -mb-[27px] w-[54px] h-[54px] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full"
                >
                  <span
                    className={`w-[54px] h-[54px] rounded-full border-2 border-b-4 shadow-[0_10px_24px_rgba(0,0,0,0.16)] flex items-center justify-center transition-transform duration-150 group-hover:scale-105 ${
                      item.surfaceClass
                    } ${isActive ? item.activeRingClass : ''}`}
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded-full text-[10.5px] font-extrabold leading-tight whitespace-nowrap shadow-sm pointer-events-none ${
                      isActive
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/95 dark:bg-[#181A24]/95 text-zinc-900 dark:text-zinc-100 border border-zinc-200/80 dark:border-zinc-700/80'
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export interface VaultCenterButtonProps {
  open: boolean;
  isVaultViewActive: boolean;
  onToggle: () => void;
}

/**
 * Raised circular Duolingo-style center Vault button using the custom generated Vault emblem.
 */
export const VaultCenterButton: React.FC<VaultCenterButtonProps> = ({
  open,
  isVaultViewActive,
  onToggle,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic(12);
        onToggle();
      }}
      aria-expanded={open}
      aria-label={open ? 'Close Vault menu' : 'Open Vault menu'}
      className="relative flex-1 flex flex-col items-center justify-end pb-1.5 cursor-pointer group focus:outline-none"
    >
      <motion.span
        whileTap={{ scale: 0.92 }}
        animate={{
          scale: open ? 1.05 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 26 }}
        className={`relative w-[56px] h-[56px] -mt-6 rounded-full border-[3px] border-white dark:border-[#111218] border-b-[5px] shadow-[0_8px_20px_rgba(16,185,129,0.40)] overflow-hidden flex items-center justify-center text-white transition-colors transform-gpu ${
          open
            ? 'bg-emerald-600 border-b-emerald-800'
            : 'bg-[#10b981] hover:bg-emerald-400 border-b-emerald-700'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
              transition={{ duration: 0.1 }}
              className="flex items-center justify-center"
            >
              <X className="w-6 h-6 stroke-[2.75]" />
            </motion.span>
          ) : (
            <motion.span
              key="vault"
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.1 }}
              className="w-full h-full flex items-center justify-center"
            >
              {imgFailed ? (
                <VaultSafeIcon className="w-7 h-7" />
              ) : (
                <img
                  src={vaultCenterIcon}
                  alt="Vault"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover scale-[1.06] pointer-events-none select-none"
                />
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
      <span
        className={`mt-0.5 text-[11px] leading-[1.2] font-extrabold transition-colors ${
          open || isVaultViewActive
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-zinc-600 dark:text-zinc-400 group-hover:text-emerald-600'
        }`}
      >
        Vault
      </span>
    </button>
  );
};
