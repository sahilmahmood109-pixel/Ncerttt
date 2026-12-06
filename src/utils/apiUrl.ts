import { Capacitor, CapacitorHttp } from './capacitorBridge';

const DEFAULT_FALLBACK_ORIGIN =
  'https://ais-pre-5ai3nvaqbznc3vxciz7b23-709727898171.asia-southeast1.run.app';

const DEPLOYED_SERVER_ORIGIN =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/+$/, '') ||
  DEFAULT_FALLBACK_ORIGIN;

export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    Capacitor.isNativePlatform() ||
    window.location.protocol === 'capacitor:' ||
    (window.location.hostname === 'localhost' && window.location.port === '')
  );
}

export function isPrivateAiStudioProxyOrigin(url: string): boolean {
  return /^https:\/\/ais-(?:pre|dev)-[^/]+\.run\.app(?:\/|$)/i.test(url);
}

/**
 * Resolves a backend `/api/...` route so it works identically on Web/PWA
 * (same-origin relative path) and inside a Capacitor Android APK (`https://localhost` WebView).
 */
export function resolveApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (isNativeApp()) {
    return `${DEPLOYED_SERVER_ORIGIN}${normalizedPath}`;
  }
  return normalizedPath;
}

export interface ApiJsonResponse<T> {
  ok: boolean;
  status: number;
  data: T;
  blockedByAuthProxy?: boolean;
}

function looksLikeHtmlAuthWall(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const lower = raw.slice(0, 600).toLowerCase();
  return (
    lower.includes('<!doctype html') ||
    lower.includes('<html') ||
    lower.includes('__cookie_check') ||
    lower.includes('cookie check')
  );
}

export const NATIVE_AUTH_PROXY_HINT =
  'The Android app is pointing to a private AI Studio preview URL that requires browser login. Deploy the app to a public URL (Cloud Run or Vercel) and set VITE_API_BASE_URL in your GitHub Actions secrets/variables, then rebuild the APK.';

/**
 * Posts JSON to an `/api/*` endpoint.
 * - On Capacitor Android APK: uses native `CapacitorHttp.post` (bypasses WebView CORS restrictions).
 * - On Web / PWA: uses `fetch` with `credentials: 'same-origin'` for same-origin calls.
 */
export async function postApiJson<T extends Record<string, unknown>>(
  path: string,
  payload: unknown,
  options?: {
    signal?: AbortSignal;
    headers?: Record<string, string>;
    timeoutMs?: number;
  }
): Promise<ApiJsonResponse<T>> {
  const url = resolveApiUrl(path);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options?.headers ?? {}),
  };

  // Use native Android HTTP bridge in Capacitor APK so WebView CORS never blocks API calls
  if (Capacitor.isNativePlatform()) {
    const nativeRes = await CapacitorHttp.post({
      url,
      headers,
      data: payload,
      connectTimeout: options?.timeoutMs ?? 25000,
      readTimeout: options?.timeoutMs ?? 45000,
    });

    const rawData: unknown = nativeRes.data;
    if (looksLikeHtmlAuthWall(rawData) || nativeRes.status === 302) {
      return {
        ok: false,
        status: nativeRes.status || 401,
        data: { error: NATIVE_AUTH_PROXY_HINT } as unknown as T,
        blockedByAuthProxy: true,
      };
    }

    let parsed: T;
    if (typeof rawData === 'string') {
      try {
        parsed = JSON.parse(rawData) as T;
      } catch {
        parsed = {
          error: isPrivateAiStudioProxyOrigin(url)
            ? NATIVE_AUTH_PROXY_HINT
            : 'Unexpected response from AI server. Please try again.',
        } as unknown as T;
      }
    } else if (rawData && typeof rawData === 'object') {
      parsed = rawData as T;
    } else {
      parsed = {} as T;
    }

    return {
      ok: nativeRes.status >= 200 && nativeRes.status < 300,
      status: nativeRes.status,
      data: parsed,
    };
  }

  // Web / PWA fetch path
  const isCrossOrigin = /^https?:\/\//i.test(url);
  const res = await fetch(url, {
    method: 'POST',
    headers,
    credentials: isCrossOrigin ? 'omit' : 'same-origin',
    signal: options?.signal,
    body: JSON.stringify(payload),
  });

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html') || res.redirected) {
    const htmlText = await res.text().catch(() => '');
    if (looksLikeHtmlAuthWall(htmlText)) {
      return {
        ok: false,
        status: res.status || 401,
        data: {
          error: isNativeApp()
            ? NATIVE_AUTH_PROXY_HINT
            : 'Your session expired. Please reload the app to reconnect Sahil AI.',
        } as unknown as T,
        blockedByAuthProxy: true,
      };
    }
  }

  const data = (await res.json().catch(() => ({}))) as T;
  return {
    ok: res.ok,
    status: res.status,
    data,
  };
}
