import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Capacitor } from './utils/capacitorBridge';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { installGlobalErrorHandlers } from './utils/errorMonitor';
import './index.css';

installGlobalErrorHandlers();

if (Capacitor.isNativePlatform()) {
  // Native APK bundles all assets locally — remove any stale SW cache from earlier builds
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister())))
      .catch(() => undefined);
  }
  if ('caches' in window) {
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .catch(() => undefined);
  }
} else if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let pendingSilentReload = false;
    let reloaded = false;

    const triggerSafeReload = () => {
      if (reloaded) return;
      // Avoid interrupting an active timed test / practice session
      if (window.location.pathname.startsWith('/practice')) {
        pendingSilentReload = true;
        return;
      }
      reloaded = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController) return;
      triggerSafeReload();
    });

    document.addEventListener('visibilitychange', () => {
      if (pendingSilentReload && document.visibilityState === 'visible') {
        triggerSafeReload();
      }
    });

    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((reg) => {
        const checkUpdate = () => {
          if (navigator.onLine) {
            reg.update().catch(() => undefined);
          }
        };
        // Check silently whenever user returns to the app & every 15 minutes
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkUpdate();
        });
        window.addEventListener('online', checkUpdate);
        window.setInterval(checkUpdate, 15 * 60 * 1000);
      })
      .catch(() => undefined);
  });
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ErrorBoundary>
);
