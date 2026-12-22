import { Capacitor, CapacitorHttp } from './capacitorBridge';
import { auth } from '../firebase';
import { reportClientError } from './errorMonitor';

async function getFirebaseAuthHeaders(
  existingHeaders?: Record<string, string>
): Promise<Record<string, string>> {
  if (existingHeaders && (existingHeaders.Authorization || existingHeaders.authorization)) {
    return {};
  }
  const currentUser = auth.currentUser;
  if (!currentUser) return {};
  try {
    const token = await currentUser.getIdToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

const DEFAULT_FALLBACK_ORIGIN =
  'https://ais-pre-5ai3nvaqbznc3vxciz7b23-709727898171.asia-southeast1.run.app';

const EXPLICIT_API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || ''
)
  .trim()
  .replace(/\/+$/, '');

const DEPLOYED_SERVER_ORIGIN = EXPLICIT_API_BASE_URL || DEFAULT_FALLBACK_ORIGIN;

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

function isStaticOnlyWebHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return (
    host.endsWith('.web.app') ||
    host.endsWith('.firebaseapp.com') ||
    host.endsWith('.github.io') ||
    host.endsWith('.pages.dev')
  );
}

function isSameOriginUrl(url: string): boolean {
  if (!/^https?:\/\//i.test(url)) return true;
  if (typeof window === 'undefined') return false;
  try {
    return new URL(url).origin === window.location.origin;
  } catch {
    return false;
  }
}

/**
 * Resolves a backend `/api/...` or static `/assets/...` route so it works across:
 * - Same-origin full-stack deployments (AI Studio Cloud Run, Vercel, local dev)
 * - Static web hosts (Firebase Hosting `*.web.app`, etc.) when `VITE_API_BASE_URL` is configured
 * - Capacitor Android APK (`https://localhost` WebView)
 */
export function resolveApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (isNativeApp()) {
    return `${DEPLOYED_SERVER_ORIGIN}${normalizedPath}`;
  }

  // On static-only web hosts (e.g., Firebase Hosting), route `/api/*` directly to explicit backend URL
  if (normalizedPath.startsWith('/api/') && EXPLICIT_API_BASE_URL && isStaticOnlyWebHost()) {
    return `${EXPLICIT_API_BASE_URL}${normalizedPath}`;
  }

  return normalizedPath;
}

export function getFallbackApiUrl(path: string, currentUrl: string): string | null {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (!normalizedPath.startsWith('/api/')) return null;
  if (!EXPLICIT_API_BASE_URL) return null;
  const candidate = `${EXPLICIT_API_BASE_URL}${normalizedPath}`;
  if (candidate === currentUrl) return null;
  if (typeof window !== 'undefined') {
    try {
      if (new URL(candidate).origin === window.location.origin) return null;
    } catch {
      return null;
    }
  }
  return candidate;
}

export interface ApiJsonResponse<T> {
  ok: boolean;
  status: number;
  data: T;
  blockedByAuthProxy?: boolean;
  sessionExpired?: boolean;
}

export function looksLikeHtmlResponse(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trimStart();
  if (!trimmed) return false;
  const lower = trimmed.slice(0, 800).toLowerCase();
  return (
    lower.startsWith('<!doctype html') ||
    lower.startsWith('<html') ||
    lower.includes('<html') ||
    lower.includes('__cookie_check') ||
    lower.includes('cookie check') ||
    lower.includes('accounts.google.com')
  );
}

function looksLikeSpaIndexHtml(raw: string): boolean {
  const lower = raw.slice(0, 2000).toLowerCase();
  return lower.includes('id="root"') || lower.includes('know your ncert');
}

export const NATIVE_AUTH_PROXY_HINT =
  'The Android app is pointing to a private AI Studio preview URL that requires browser login. Deploy the backend to a public URL (Cloud Run or Vercel) and set VITE_API_BASE_URL in your GitHub Actions secrets/variables, then rebuild the APK.';

export const STATIC_HOST_API_HINT =
  'This static hosting URL does not have an AI backend attached. Configure VITE_API_BASE_URL pointing to your deployed backend (Vercel or Cloud Run) and redeploy.';

export const SESSION_EXPIRED_HINT =
  'Your preview session needs a quick refresh. Tap Reload App below to reconnect Sahil AI.';

/**
 * Attempts to silently refresh an expired same-origin proxy cookie via a lightweight GET /api/health.
 * GET requests cleanly complete proxy cookie-check redirects, whereas POST requests cannot replay their body.
 */
async function tryWarmUpSameOriginSession(signal?: AbortSignal): Promise<boolean> {
  if (typeof window === 'undefined' || isNativeApp()) return false;
  try {
    const res = await fetch('/api/health', {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
      signal,
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
    });
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.ok || ct.includes('text/html')) return false;
    const text = await res.text().catch(() => '');
    return text.includes('"ok"') && !looksLikeHtmlResponse(text);
  } catch {
    return false;
  }
}

export interface ApiFetchResult {
  response: Response;
  usedUrl: string;
  isHtml: boolean;
  htmlBody?: string;
  isSpaFallback?: boolean;
}

/**
 * Performs a resilient POST request to an `/api/*` endpoint on Web / PWA / TWA:
 * - Sends `credentials: 'include'` for same-origin calls & `cache: 'no-store'`
 * - NEVER rejects a valid JSON or SSE stream solely because `response.redirected` is true
 * - If an HTML auth-wall / cookie-check page is returned on same-origin, silently warms up
 *   the session via `GET /api/health` and retries the POST once automatically
 * - If same-origin returns the SPA `index.html` rewrite and `VITE_API_BASE_URL` is configured,
 *   automatically retries against the configured backend URL
 */
export async function fetchApiPost(
  path: string,
  payload: unknown,
  options?: {
    signal?: AbortSignal;
    headers?: Record<string, string>;
    accept?: string;
  }
): Promise<ApiFetchResult> {
  const primaryUrl = resolveApiUrl(path);
  const bodyStr = JSON.stringify(payload);
  const authHeaders = await getFirebaseAuthHeaders(options?.headers);

  const doFetch = async (targetUrl: string): Promise<Response> => {
    const sameOrigin = isSameOriginUrl(targetUrl);
    return fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: options?.accept ?? 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...authHeaders,
        ...(options?.headers ?? {}),
      },
      credentials: sameOrigin ? 'include' : 'omit',
      cache: 'no-store',
      signal: options?.signal,
      body: bodyStr,
    });
  };

  let usedUrl = primaryUrl;
  let res = await doFetch(usedUrl);
  let ct = (res.headers.get('content-type') || '').toLowerCase();

  // Valid SSE or JSON response — accept immediately even if an intermediate proxy redirected (307/308)
  if (ct.includes('text/event-stream') || ct.includes('application/json')) {
    return { response: res, usedUrl, isHtml: false };
  }

  // Only inspect body if the server actually returned HTML (e.g. proxy cookie-check or static SPA rewrite)
  if (ct.includes('text/html')) {
    let htmlText = await res.text().catch(() => '');
    const isSpa = looksLikeSpaIndexHtml(htmlText);

    // Recovery 1: If static host returned SPA index.html and an explicit API backend is configured, retry there
    const fallbackUrl = getFallbackApiUrl(path, usedUrl);
    if (isSpa && fallbackUrl) {
      usedUrl = fallbackUrl;
      res = await doFetch(usedUrl);
      ct = (res.headers.get('content-type') || '').toLowerCase();
      if (!ct.includes('text/html')) {
        return { response: res, usedUrl, isHtml: false };
      }
      htmlText = await res.text().catch(() => '');
    }

    // Recovery 2: If same-origin auth proxy returned cookie-check HTML, warm up session via GET /api/health & retry POST once
    if (!isSpa && isSameOriginUrl(usedUrl)) {
      const warmed = await tryWarmUpSameOriginSession(options?.signal);
      if (warmed) {
        res = await doFetch(usedUrl);
        ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!ct.includes('text/html')) {
          return { response: res, usedUrl, isHtml: false };
        }
        htmlText = await res.text().catch(() => '');
      }
      // If warm-up failed and an explicit public backend URL exists, try it as a final recovery
      if (fallbackUrl && !isPrivateAiStudioProxyOrigin(fallbackUrl)) {
        usedUrl = fallbackUrl;
        res = await doFetch(usedUrl);
        ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!ct.includes('text/html')) {
          return { response: res, usedUrl, isHtml: false };
        }
        htmlText = await res.text().catch(() => '');
      }
    }

    return {
      response: res,
      usedUrl,
      isHtml: true,
      htmlBody: htmlText,
      isSpaFallback: looksLikeSpaIndexHtml(htmlText),
    };
  }

  return { response: res, usedUrl, isHtml: false };
}

export function buildHtmlProxyErrorMessage(opts: {
  usedUrl: string;
  isSpaFallback?: boolean;
}): { message: string; sessionExpired: boolean } {
  if (isNativeApp()) {
    return {
      message: isPrivateAiStudioProxyOrigin(opts.usedUrl)
        ? NATIVE_AUTH_PROXY_HINT
        : 'AI server returned an unexpected web page instead of JSON. Please verify VITE_API_BASE_URL and try again.',
      sessionExpired: false,
    };
  }
  if (opts.isSpaFallback) {
    return {
      message: STATIC_HOST_API_HINT,
      sessionExpired: false,
    };
  }
  return {
    message: SESSION_EXPIRED_HINT,
    sessionExpired: true,
  };
}

function createLinkedAbortController(
  externalSignal?: AbortSignal,
  timeoutMs?: number
): { signal?: AbortSignal; cleanup: () => void; didTimeout: () => boolean } {
  if (!externalSignal && !timeoutMs) {
    return { signal: undefined, cleanup: () => undefined, didTimeout: () => false };
  }
  if (externalSignal && !timeoutMs) {
    return { signal: externalSignal, cleanup: () => undefined, didTimeout: () => false };
  }
  const controller = new AbortController();
  let timedOut = false;
  let timer: number | null = null;

  const onExternalAbort = () => {
    controller.abort();
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  if (typeof window !== 'undefined' && timeoutMs && timeoutMs > 0) {
    timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
  }

  return {
    signal: controller.signal,
    didTimeout: () => timedOut,
    cleanup: () => {
      if (timer !== null && typeof window !== 'undefined') {
        window.clearTimeout(timer);
      }
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    },
  };
}

/**
 * Posts JSON to an `/api/*` endpoint.
 * - On Capacitor Android APK: uses native `CapacitorHttp.post` (bypasses WebView CORS restrictions).
 * - On Web / PWA: uses `fetchApiPost` with automatic session warm-up, timeout enforcement & single-read JSON parsing.
 */
export async function postApiJson<T extends object>(
  path: string,
  payload: unknown,
  options?: {
    signal?: AbortSignal;
    headers?: Record<string, string>;
    timeoutMs?: number;
  }
): Promise<ApiJsonResponse<T>> {
  const url = resolveApiUrl(path);
  const authHeaders = await getFirebaseAuthHeaders(options?.headers);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    ...authHeaders,
    ...(options?.headers ?? {}),
  };

  // Use native Android HTTP bridge in Capacitor APK when available so WebView CORS never blocks API calls
  if (Capacitor.isNativePlatform() && CapacitorHttp.isAvailable()) {
    if (options?.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    try {
      const nativeRes = await CapacitorHttp.post({
        url,
        headers,
        data: payload,
        connectTimeout: options?.timeoutMs ?? 25000,
        readTimeout: options?.timeoutMs ?? 45000,
      });
      if (options?.signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const rawData: unknown = nativeRes.data;
      if (looksLikeHtmlResponse(rawData) || nativeRes.status === 302) {
        const hint = buildHtmlProxyErrorMessage({
          usedUrl: url,
          isSpaFallback: typeof rawData === 'string' && looksLikeSpaIndexHtml(rawData),
        });
        return {
          ok: false,
          status: nativeRes.status || 401,
          data: { error: hint.message } as unknown as T,
          blockedByAuthProxy: true,
          sessionExpired: hint.sessionExpired,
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
    } catch (nativeErr) {
      if (options?.signal?.aborted) throw nativeErr;
      // Fall through to standard WebView fetch() with CORS headers
    }
  }

  // Web / PWA / TWA resilient fetch path with optional timeout enforcement
  const linkedAbort = createLinkedAbortController(options?.signal, options?.timeoutMs);
  try {
    const fetched = await fetchApiPost(path, payload, {
      signal: linkedAbort.signal,
      headers: options?.headers,
      accept: 'application/json',
    });

    if (fetched.isHtml) {
      const hint = buildHtmlProxyErrorMessage({
        usedUrl: fetched.usedUrl,
        isSpaFallback: fetched.isSpaFallback,
      });
      return {
        ok: false,
        status: fetched.response.status || 401,
        data: { error: hint.message } as unknown as T,
        blockedByAuthProxy: true,
        sessionExpired: hint.sessionExpired,
      };
    }

    // Read body ONCE to prevent "Body has already been consumed" bugs on redirected responses
    const rawText = await fetched.response.text().catch(() => '');
    if (looksLikeHtmlResponse(rawText)) {
      const hint = buildHtmlProxyErrorMessage({
        usedUrl: fetched.usedUrl,
        isSpaFallback: looksLikeSpaIndexHtml(rawText),
      });
      return {
        ok: false,
        status: fetched.response.status || 401,
        data: { error: hint.message } as unknown as T,
        blockedByAuthProxy: true,
        sessionExpired: hint.sessionExpired,
      };
    }

    let data: T;
    try {
      data = (rawText ? JSON.parse(rawText) : {}) as T;
    } catch {
      data = {} as T;
    }

    if (fetched.response.status >= 500) {
      const errMsg =
        (data as { error?: string })?.error || `HTTP ${fetched.response.status}`;
      reportClientError('api.post', errMsg, { path, status: fetched.response.status });
    }

    return {
      ok: fetched.response.ok,
      status: fetched.response.status,
      data,
    };
  } catch (err) {
    if (linkedAbort.didTimeout() && !options?.signal?.aborted) {
      const timeoutErr = new Error('Request timed out. Please try again.');
      reportClientError('api.post.timeout', timeoutErr, { path });
      throw timeoutErr;
    }
    if (!(err instanceof DOMException && err.name === 'AbortError')) {
      reportClientError('api.post.error', err, { path });
    }
    throw err;
  } finally {
    linkedAbort.cleanup();
  }
}

/**
 * Performs a resilient GET or DELETE JSON request to an `/api/*` endpoint across Web, PWA, and Capacitor APK.
 */
export async function requestApiJson<T extends object>(
  method: 'GET' | 'DELETE',
  path: string,
  options?: {
    signal?: AbortSignal;
    headers?: Record<string, string>;
    timeoutMs?: number;
  }
): Promise<ApiJsonResponse<T>> {
  const primaryUrl = resolveApiUrl(path);
  const authHeaders = await getFirebaseAuthHeaders(options?.headers);
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    ...authHeaders,
    ...(options?.headers ?? {}),
  };

  if (Capacitor.isNativePlatform() && CapacitorHttp.isAvailable()) {
    if (options?.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    try {
      const nativeRes = await CapacitorHttp.request({
        method,
        url: primaryUrl,
        headers,
        connectTimeout: options?.timeoutMs ?? 20000,
        readTimeout: options?.timeoutMs ?? 30000,
      });
      const rawData: unknown = nativeRes.data;
      if (looksLikeHtmlResponse(rawData) || nativeRes.status === 302) {
        const hint = buildHtmlProxyErrorMessage({
          usedUrl: primaryUrl,
          isSpaFallback: typeof rawData === 'string' && looksLikeSpaIndexHtml(rawData),
        });
        return {
          ok: false,
          status: nativeRes.status || 401,
          data: { error: hint.message } as unknown as T,
          blockedByAuthProxy: true,
          sessionExpired: hint.sessionExpired,
        };
      }
      let parsed: T;
      if (typeof rawData === 'string') {
        try {
          parsed = JSON.parse(rawData) as T;
        } catch {
          parsed = {} as T;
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
    } catch (nativeErr) {
      if (options?.signal?.aborted) throw nativeErr;
      // Fall through to standard WebView fetch()
    }
  }

  const linkedAbort = createLinkedAbortController(options?.signal, options?.timeoutMs);
  const doFetch = async (targetUrl: string): Promise<Response> => {
    const sameOrigin = isSameOriginUrl(targetUrl);
    return fetch(targetUrl, {
      method,
      headers,
      credentials: sameOrigin ? 'include' : 'omit',
      cache: 'no-store',
      signal: linkedAbort.signal,
    });
  };

  try {
    let usedUrl = primaryUrl;
    let res = await doFetch(usedUrl);
    let rawText = await res.text().catch(() => '');

    if (looksLikeHtmlResponse(rawText)) {
      const isSpa = looksLikeSpaIndexHtml(rawText);
      const fallbackUrl = getFallbackApiUrl(path, usedUrl);
      if (isSpa && fallbackUrl) {
        usedUrl = fallbackUrl;
        res = await doFetch(usedUrl);
        rawText = await res.text().catch(() => '');
      } else if (!isSpa && isSameOriginUrl(usedUrl)) {
        const warmed = await tryWarmUpSameOriginSession(linkedAbort.signal);
        if (warmed) {
          res = await doFetch(usedUrl);
          rawText = await res.text().catch(() => '');
        }
      }

      if (looksLikeHtmlResponse(rawText)) {
        const hint = buildHtmlProxyErrorMessage({
          usedUrl,
          isSpaFallback: looksLikeSpaIndexHtml(rawText),
        });
        return {
          ok: false,
          status: res.status || 401,
          data: { error: hint.message } as unknown as T,
          blockedByAuthProxy: true,
          sessionExpired: hint.sessionExpired,
        };
      }
    }

    let data: T;
    try {
      data = (rawText ? JSON.parse(rawText) : {}) as T;
    } catch {
      data = {} as T;
    }

    return {
      ok: res.ok,
      status: res.status,
      data,
    };
  } catch (err) {
    if (linkedAbort.didTimeout() && !options?.signal?.aborted) {
      throw new Error('Request timed out. Please try again.');
    }
    throw err;
  } finally {
    linkedAbort.cleanup();
  }
}
