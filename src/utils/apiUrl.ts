import { Capacitor } from '@capacitor/core';

const DEPLOYED_SERVER_ORIGIN =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://ais-pre-5ai3nvaqbznc3vxciz7b23-709727898171.asia-southeast1.run.app';

/**
 * Resolves a backend `/api/...` route so it works identically on Web/PWA
 * (relative path) and inside a Capacitor Android APK (`https://localhost` webview).
 */
export function resolveApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (typeof window !== 'undefined') {
    const isNative =
      Capacitor.isNativePlatform() ||
      window.location.protocol === 'capacitor:' ||
      (window.location.hostname === 'localhost' && window.location.port === '');
    if (isNative) {
      return `${DEPLOYED_SERVER_ORIGIN}${normalizedPath}`;
    }
  }
  return normalizedPath;
}
