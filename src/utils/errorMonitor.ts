export interface ClientErrorRecord {
  id: string;
  timestampIso: string;
  source: string;
  message: string;
  stack?: string;
  route?: string;
  context?: Record<string, unknown>;
}

const ERROR_LOG_STORAGE_KEY = 'kyn_error_log_v1';
const MAX_ERROR_LOG_ENTRIES = 30;
const DEDUPE_WINDOW_MS = 5000;

let handlersInstalled = false;
let lastErrorSignature = '';
let lastErrorAtMs = 0;

function extractErrorMessage(err: unknown): { message: string; stack?: string } {
  if (err instanceof Error) {
    return {
      message: err.message || err.name || 'Unknown Error',
      stack: err.stack ? err.stack.slice(0, 1500) : undefined,
    };
  }
  if (typeof err === 'string') {
    return { message: err.slice(0, 500) };
  }
  try {
    return { message: JSON.stringify(err).slice(0, 500) };
  } catch {
    return { message: 'Unknown non-serializable error' };
  }
}

export function getRecentErrorLogs(): ClientErrorRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ERROR_LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClientErrorRecord[]) : [];
  } catch {
    return [];
  }
}

function persistErrorRecord(record: ClientErrorRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getRecentErrorLogs();
    const next = [record, ...existing].slice(0, MAX_ERROR_LOG_ENTRIES);
    window.localStorage.setItem(ERROR_LOG_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

function forwardToSentryIfConfigured(record: ClientErrorRecord): void {
  const dsn = ((import.meta as { env?: Record<string, unknown> })?.env?.VITE_SENTRY_DSN as string | undefined)?.trim();
  if (!dsn || typeof fetch !== 'function') return;
  try {
    const parsed = new URL(dsn);
    const publicKey = parsed.username;
    const projectId = parsed.pathname.replace(/^\/+/, '');
    if (!publicKey || !projectId) return;
    const endpoint = `${parsed.protocol}//${parsed.host}/api/${projectId}/envelope/`;
    const eventId = record.id.replace(/[^a-f0-9]/gi, '').padEnd(32, '0').slice(0, 32);
    const header = JSON.stringify({ event_id: eventId, sent_at: record.timestampIso, dsn });
    const itemHeader = JSON.stringify({ type: 'event' });
    const payload = JSON.stringify({
      event_id: eventId,
      timestamp: record.timestampIso,
      platform: 'javascript',
      level: 'error',
      logger: record.source,
      message: record.message,
      extra: {
        route: record.route,
        stack: record.stack,
        ...(record.context || {}),
      },
    });
    const envelope = `${header}\n${itemHeader}\n${payload}`;
    void fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-sentry-envelope',
        'X-Sentry-Auth': `Sentry sentry_version=7, sentry_key=${publicKey}`,
      },
      body: envelope,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // ignore malformed DSN
  }
}

export function reportClientError(
  source: string,
  error: unknown,
  context?: Record<string, unknown>
): void {
  const { message, stack } = extractErrorMessage(error);
  if (!message) return;

  const now = Date.now();
  const signature = `${source}:${message}`;
  if (signature === lastErrorSignature && now - lastErrorAtMs < DEDUPE_WINDOW_MS) {
    return;
  }
  lastErrorSignature = signature;
  lastErrorAtMs = now;

  const record: ClientErrorRecord = {
    id: `${now.toString(16)}${Math.random().toString(16).slice(2, 10)}`,
    timestampIso: new Date(now).toISOString(),
    source,
    message: message.slice(0, 500),
    stack,
    route: typeof window !== 'undefined' ? window.location.pathname : undefined,
    context,
  };

  persistErrorRecord(record);
  forwardToSentryIfConfigured(record);
}

export function formatErrorReportForCopy(latestErrorMessage?: string): string {
  const logs = getRecentErrorLogs().slice(0, 5);
  return JSON.stringify(
    {
      latestError: latestErrorMessage || logs[0]?.message || 'None',
      route: typeof window !== 'undefined' ? window.location.href : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      recentLogs: logs,
    },
    null,
    2
  );
}

export function installGlobalErrorHandlers(): void {
  if (handlersInstalled || typeof window === 'undefined') return;
  handlersInstalled = true;

  window.addEventListener('error', (event) => {
    reportClientError('window.error', event.error || event.message, {
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    if (reason instanceof DOMException && reason.name === 'AbortError') return;
    reportClientError('unhandledrejection', reason);
  });
}
