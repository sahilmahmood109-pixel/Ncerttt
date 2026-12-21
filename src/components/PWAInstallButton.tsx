import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall, usePWAReadiness } from '../hooks/usePWAInstall';
import { useBackButtonLayer } from '../utils/backNavigation';

interface PWAInstallButtonProps {
  variant?: 'header' | 'sidebar';
  onInstalled?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'sidebar',
  onInstalled,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const readiness = usePWAReadiness(showGuideModal);

  useBackButtonLayer(showGuideModal, () => setShowGuideModal(false));

  // Automatically hide once running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  // In header mode, only surface when native install prompt or iOS install is directly actionable
  if (variant === 'header' && !isInstallable && !isIOS) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onInstalled?.();
      }
      return;
    }
    setShowGuideModal(true);
  };

  const handleCopyOrigin = async () => {
    if (!readiness.currentOrigin) return;
    try {
      await navigator.clipboard.writeText(readiness.currentOrigin);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const renderCheckRow = (label: string, ready: boolean) => (
    <div className="flex items-center justify-between text-xs py-1.5">
      <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
      {readiness.checking ? (
        <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
          <Loader2 className="w-3 h-3 animate-spin" />
          <span>Checking</span>
        </span>
      ) : ready ? (
        <span className="inline-flex items-center gap-1.5 font-mono text-emerald-600 dark:text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Ready</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 font-mono text-amber-600 dark:text-amber-400">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Requires HTTPS host</span>
        </span>
      )}
    </div>
  );

  return (
    <>
      {variant === 'header' ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={handleClick}
          className="px-3 py-1.5 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          title="Install Know Your NCERT as an app"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Install App</span>
        </motion.button>
      ) : (
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={handleClick}
          className="w-full px-3 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#181A24] hover:bg-zinc-50 dark:hover:bg-[#202330] text-xs font-extrabold text-zinc-800 dark:text-zinc-100 active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{isIOS ? 'Install on iOS' : 'Install / Android APK'}</span>
        </motion.button>
      )}

      <AnimatePresence>
        {showGuideModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setShowGuideModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500 border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 text-white flex items-center justify-center text-xs font-mono font-black shrink-0">
                    KN
                  </span>
                  <div>
                    <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                      {isIOS
                        ? 'Install on iPhone / iPad'
                        : 'Install App & Android APK Guide'}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Standalone app with offline NCERT practice
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  aria-label="Close install instructions"
                  className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Live Client-Side PWA Readiness Checks */}
              <div className="px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#18181C] divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                {renderCheckRow('Web App Manifest (manifest.json)', readiness.manifestReady)}
                {renderCheckRow('Offline Service Worker (sw.js)', readiness.serviceWorkerReady)}
                {renderCheckRow('PWABuilder Package Assets', readiness.manifestReady)}
              </div>

              {isIOS ? (
                <ol className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-zinc-400 mt-0.5">
                      01
                    </span>
                    <span>
                      Tap the{' '}
                      <strong className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100">
                        Share <Share className="w-3.5 h-3.5" />
                      </strong>{' '}
                      button in the Safari toolbar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-zinc-400 mt-0.5">
                      02
                    </span>
                    <span>
                      Scroll down and tap{' '}
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        Add to Home Screen
                      </strong>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-zinc-400 mt-0.5">
                      03
                    </span>
                    <span>
                      Tap{' '}
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        Add
                      </strong>{' '}
                      to launch Know Your NCERT in full-screen app mode.
                    </span>
                  </li>
                </ol>
              ) : (
                <div className="space-y-3.5">
                  {readiness.isLoginWalledPreview && (
                    <div className="p-3 rounded-lg border border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/20 text-xs text-amber-900 dark:text-amber-200 leading-relaxed space-y-1">
                      <p className="font-medium flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>Important for PWABuilder APK Export</span>
                      </p>
                      <p>
                        AI Studio preview links require Google sign-in, which blocks PWABuilder from reading{' '}
                        <span className="font-mono">manifest.json</span>. Deploy to a public HTTPS URL (Cloud Run public, Firebase Hosting, or Vercel) first, then paste that public link into PWABuilder.
                      </p>
                    </div>
                  )}

                  <ol className="space-y-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-zinc-400 mt-0.5">
                        01
                      </span>
                      <span>
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          Fastest browser install:
                        </strong>{' '}
                        Open your live URL in Chrome/Edge and tap{' '}
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          Install app
                        </strong>{' '}
                        in the browser menu.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-zinc-400 mt-0.5">
                        02
                      </span>
                      <span>
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          Export Android APK:
                        </strong>{' '}
                        Paste your <strong className="text-zinc-900 dark:text-zinc-100">public</strong> HTTPS URL into{' '}
                        <span className="font-mono">pwabuilder.com</span>, choose{' '}
                        <strong className="text-zinc-900 dark:text-zinc-100">
                          Package for Stores → Android
                        </strong>
                        , and generate the APK ZIP.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-zinc-400 mt-0.5">
                        03
                      </span>
                      <span>
                        Share the generated <span className="font-mono">.apk</span> file with friends and students for direct Android installation.
                      </span>
                    </li>
                  </ol>

                  {!readiness.isLoginWalledPreview && readiness.currentOrigin && (
                    <button
                      type="button"
                      onClick={handleCopyOrigin}
                      className="w-full py-2.5 px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-zinc-50 dark:bg-[#1A1C26] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#222532] active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied public URL for PWABuilder</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy URL ({readiness.currentOrigin})</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full py-2.5 text-xs font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
