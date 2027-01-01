import React, { useEffect, useState } from 'react';
import { Download, Sparkles, X } from 'lucide-react';

declare const __APP_BUILD_NUMBER__: number;

const REPO_LATEST_RELEASE_API =
  'https://api.github.com/repos/sahilmahmood109-pixel/Ncerttt/releases/latest';
const DISMISSED_KEY = 'kyn-dismissed-apk-update-v1';

interface ApkUpdateInfo {
  version: number;
  title: string;
  downloadUrl: string;
  releaseUrl: string;
  sizeLabel: string | null;
}

function isNativeAndroidApp(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    Capacitor?: { isNativePlatform?: () => boolean; getPlatform?: () => string };
  };
  if (typeof win.Capacitor?.isNativePlatform === 'function') {
    return win.Capacitor.isNativePlatform();
  }
  return window.location.protocol === 'capacitor:';
}

function parseVersionFromTag(tag: string): number | null {
  const match = tag.trim().match(/^(?:apk-)?v(\d+)$/i);
  if (!match) return null;
  const num = Number.parseInt(match[1], 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function formatBytesToMb(bytes: unknown): string | null {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const AppUpdateBanner: React.FC = () => {
  const [update, setUpdate] = useState<ApkUpdateInfo | null>(null);

  useEffect(() => {
    const currentBuild =
      typeof __APP_BUILD_NUMBER__ === 'number' && Number.isFinite(__APP_BUILD_NUMBER__)
        ? __APP_BUILD_NUMBER__
        : 0;
    if (currentBuild <= 0 || !isNativeAndroidApp()) return;

    let cancelled = false;
    let lastCheckedMs = 0;
    const CHECK_COOLDOWN_MS = 30 * 60 * 1000;

    const checkLatestRelease = async () => {
      const now = Date.now();
      if (now - lastCheckedMs < CHECK_COOLDOWN_MS || !navigator.onLine) return;
      lastCheckedMs = now;
      try {
        const res = await fetch(REPO_LATEST_RELEASE_API, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: AbortSignal.timeout(7000),
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          tag_name?: string;
          name?: string;
          html_url?: string;
          assets?: Array<{ name?: string; browser_download_url?: string; size?: number }>;
        };
        const tag = typeof data.tag_name === 'string' ? data.tag_name : '';
        const remoteVersion = parseVersionFromTag(tag);
        if (!remoteVersion || remoteVersion <= currentBuild) return;

        try {
          const dismissed = Number.parseInt(localStorage.getItem(DISMISSED_KEY) || '', 10);
          if (Number.isFinite(dismissed) && dismissed >= remoteVersion) return;
        } catch {
          // ignore storage errors
        }

        const apkAsset = (Array.isArray(data.assets) ? data.assets : []).find(
          (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk') && a.browser_download_url
        );
        const downloadUrl = apkAsset?.browser_download_url || data.html_url;
        if (!downloadUrl || cancelled) return;

        setUpdate({
          version: remoteVersion,
          title: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : `Update v${remoteVersion}`,
          downloadUrl,
          releaseUrl: data.html_url || downloadUrl,
          sizeLabel: formatBytesToMb(apkAsset?.size),
        });
      } catch {
        // Silent failure when offline or rate-limited
      }
    };

    const timer = window.setTimeout(() => {
      void checkLatestRelease();
    }, 1800);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkLatestRelease();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (!update) return null;

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, String(update.version));
    } catch {
      // ignore storage errors
    }
    setUpdate(null);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto mb-3 w-full max-w-4xl rounded-2xl border-2 border-b-[4px] border-emerald-400 dark:border-emerald-600 bg-gradient-to-r from-emerald-50 via-white to-sky-50 dark:from-emerald-950/60 dark:via-[#15161F] dark:to-sky-950/40 px-4 py-3 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">
                New Update Available · v{update.version}
              </p>
              {update.sizeLabel && (
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-[10.5px] font-black text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {update.sizeLabel}
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 mt-0.5">
              Tap Update Now to download &amp; install the latest APK directly.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={update.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-[3px] border-emerald-600 bg-emerald-500 hover:bg-emerald-600 px-3.5 py-1.5 text-xs font-black text-white transition-all active:translate-y-[1px] active:border-b-2"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Update Now</span>
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss update banner"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
