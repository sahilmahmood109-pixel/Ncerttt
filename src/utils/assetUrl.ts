import { Capacitor } from './capacitorBridge';

const REMOTE_ASSET_ORIGIN = (
  (import.meta.env.VITE_PUBLIC_ASSET_ORIGIN as string | undefined) ||
  'https://ncerttt.vercel.app'
)
  .trim()
  .replace(/\/+$/, '');

const REMOTE_ONLY_IN_APK_PREFIXES = [
  '/assets/biology-pdfs/',
  '/assets/sahil-physics/',
  '/assets/sahil-chemistry/',
  '/assets/sahil-chemistry-sol/',
  '/assets/pyq-diagrams/',
  '/data/hi/',
];

function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    Capacitor.isNativePlatform() ||
    window.location.protocol === 'capacitor:' ||
    (window.location.hostname === 'localhost' && window.location.port === '')
  );
}

/**
 * In the Android APK, heavy PDFs & diagram packs are excluded from the APK
 * to keep download size small (~25 MB) and fetched from the live Vercel CDN.
 * On web (Vercel / local dev), relative `/assets/...` paths are used directly.
 */
export function resolvePublicAssetUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!isCapacitorNative()) return path;
  if (REMOTE_ONLY_IN_APK_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return `${REMOTE_ASSET_ORIGIN}${path}`;
  }
  return path;
}
