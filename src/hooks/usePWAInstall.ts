import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isCapacitorNative = Boolean(
      (
        window as unknown as {
          Capacitor?: { isNativePlatform?: () => boolean };
        }
      ).Capacitor?.isNativePlatform?.()
    );
    const isStandalone =
      isCapacitorNative ||
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice =
      /iphone|ipad|ipod/.test(ua) ||
      (window.navigator.platform === 'MacIntel' &&
        window.navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    mediaQuery.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export interface PWAReadinessStatus {
  checking: boolean;
  manifestReady: boolean;
  serviceWorkerReady: boolean;
  offlineReady: boolean;
  isLoginWalledPreview: boolean;
  currentOrigin: string;
}

export function usePWAReadiness(enabled: boolean): PWAReadinessStatus {
  const [status, setStatus] = useState<PWAReadinessStatus>({
    checking: false,
    manifestReady: false,
    serviceWorkerReady: false,
    offlineReady: false,
    isLoginWalledPreview: false,
    currentOrigin: '',
  });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    let cancelled = false;

    const origin = window.location.origin;
    const host = window.location.hostname.toLowerCase();
    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();
    const isLoginWalledPreview =
      inIframe ||
      host.includes('aistudio.google.com') ||
      host.startsWith('ais-dev-') ||
      host.startsWith('ais-pre-');

    setStatus((prev) => ({
      ...prev,
      checking: true,
      isLoginWalledPreview,
      currentOrigin: origin,
    }));

    const runChecks = async () => {
      let manifestReady = false;
      let serviceWorkerReady = false;

      try {
        const link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
        const manifestUrl = link?.getAttribute('href') || '/manifest.json';
        const res = await fetch(manifestUrl, { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as {
            name?: string;
            start_url?: string;
            icons?: unknown[];
          };
          manifestReady = Boolean(
            data?.name &&
              data?.start_url &&
              Array.isArray(data?.icons) &&
              data.icons.length >= 2
          );
        }
      } catch {
        manifestReady = false;
      }

      try {
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          serviceWorkerReady = regs.some(
            (r) => Boolean(r.active || r.installing || r.waiting)
          );
        }
      } catch {
        serviceWorkerReady = false;
      }

      if (!cancelled) {
        setStatus({
          checking: false,
          manifestReady,
          serviceWorkerReady,
          offlineReady: manifestReady && serviceWorkerReady,
          isLoginWalledPreview,
          currentOrigin: origin,
        });
      }
    };

    void runChecks();

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return status;
}
