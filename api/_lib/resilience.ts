import crypto from 'node:crypto';

// ============================================================================
// 1. OpenTelemetry-compatible W3C Traceparent & Structured JSON Logging
// ============================================================================

export interface TraceSpan {
  traceId: string;
  spanId: string;
  traceparent: string;
  route: string;
  startedAtMs: number;
}

export function startSpan(
  route: string,
  incomingTraceparent?: string | string[]
): TraceSpan {
  const raw = Array.isArray(incomingTraceparent)
    ? incomingTraceparent[0]
    : incomingTraceparent;
  let traceId = '';
  if (raw) {
    const m = raw.trim().match(/^00-([0-9a-f]{32})-[0-9a-f]{16}-[0-9a-f]{2}$/i);
    if (m) traceId = m[1].toLowerCase();
  }
  if (!traceId) {
    traceId = crypto.randomBytes(16).toString('hex');
  }
  const spanId = crypto.randomBytes(8).toString('hex');
  return {
    traceId,
    spanId,
    traceparent: `00-${traceId}-${spanId}-01`,
    route,
    startedAtMs: Date.now(),
  };
}

export function logStructured(
  level: 'info' | 'warn' | 'error',
  event: string,
  fields: Record<string, unknown>
): void {
  const entry = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    ...fields,
  });
  if (level === 'error') console.error(entry);
  else if (level === 'warn') console.warn(entry);
  else console.log(entry);
}

// ============================================================================
// 2. Rolling p50 / p95 / p99 API Latency Monitor
// ============================================================================

const MAX_LATENCY_SAMPLES = 500;
const latencySamplesByRoute = new Map<string, number[]>();

export function recordApiLatency(route: string, latencyMs: number): void {
  if (!Number.isFinite(latencyMs) || latencyMs < 0) return;
  const list = latencySamplesByRoute.get(route) ?? [];
  list.push(Math.round(latencyMs));
  if (list.length > MAX_LATENCY_SAMPLES) {
    list.splice(0, list.length - MAX_LATENCY_SAMPLES);
  }
  latencySamplesByRoute.set(route, list);
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)
  );
  return sorted[idx];
}

export function getLatencyStats(): Record<
  string,
  { count: number; p50Ms: number; p95Ms: number; p99Ms: number }
> {
  const out: Record<
    string,
    { count: number; p50Ms: number; p95Ms: number; p99Ms: number }
  > = {};
  for (const [route, samples] of latencySamplesByRoute.entries()) {
    const sorted = [...samples].sort((a, b) => a - b);
    out[route] = {
      count: sorted.length,
      p50Ms: percentile(sorted, 50),
      p95Ms: percentile(sorted, 95),
      p99Ms: percentile(sorted, 99),
    };
  }
  return out;
}

// ============================================================================
// 3. Circuit Breaker (per upstream service)
// ============================================================================

export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export class CircuitBreaker {
  readonly name: string;
  private state: CircuitState = 'CLOSED';
  private consecutiveFailures = 0;
  private openedAtMs = 0;
  private readonly failureThreshold: number;
  private readonly cooldownMs: number;

  constructor(
    name: string,
    opts?: { failureThreshold?: number; cooldownMs?: number }
  ) {
    this.name = name;
    this.failureThreshold = opts?.failureThreshold ?? 5;
    this.cooldownMs = opts?.cooldownMs ?? 30_000;
  }

  canExecute(nowMs = Date.now()): boolean {
    if (this.state === 'CLOSED') return true;
    if (this.state === 'OPEN') {
      if (nowMs - this.openedAtMs >= this.cooldownMs) {
        this.state = 'HALF_OPEN';
        return true;
      }
      return false;
    }
    // HALF_OPEN allows probe
    return true;
  }

  recordSuccess(): void {
    this.consecutiveFailures = 0;
    this.state = 'CLOSED';
  }

  recordFailure(nowMs = Date.now()): void {
    this.consecutiveFailures += 1;
    if (
      this.state === 'HALF_OPEN' ||
      this.consecutiveFailures >= this.failureThreshold
    ) {
      this.state = 'OPEN';
      this.openedAtMs = nowMs;
    }
  }

  getStatus(nowMs = Date.now()): {
    name: string;
    state: CircuitState;
    consecutiveFailures: number;
  } {
    // Refresh OPEN -> HALF_OPEN view lazily
    this.canExecute(nowMs);
    return {
      name: this.name,
      state: this.state,
      consecutiveFailures: this.consecutiveFailures,
    };
  }
}

const circuitRegistry = new Map<string, CircuitBreaker>();

export function getCircuitBreaker(
  name: string,
  opts?: { failureThreshold?: number; cooldownMs?: number }
): CircuitBreaker {
  let cb = circuitRegistry.get(name);
  if (!cb) {
    cb = new CircuitBreaker(name, opts);
    circuitRegistry.set(name, cb);
  }
  return cb;
}

export function getAllCircuitStatuses(): Record<
  string,
  { state: CircuitState; consecutiveFailures: number }
> {
  const out: Record<
    string,
    { state: CircuitState; consecutiveFailures: number }
  > = {};
  for (const [name, cb] of circuitRegistry.entries()) {
    const st = cb.getStatus();
    out[name] = {
      state: st.state,
      consecutiveFailures: st.consecutiveFailures,
    };
  }
  return out;
}

// ============================================================================
// 4. Optional Upstash Redis REST Cache + Bounded In-Memory LRU Cache
// ============================================================================

interface CacheEntry {
  value: string;
  expiresAtMs: number;
}

const MAX_LOCAL_CACHE = 250;
const localLruCache = new Map<string, CacheEntry>();

function getRedisConfig(): { url: string; token: string } | null {
  const url = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token) return null;
  return { url, token };
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const now = Date.now();
  const local = localLruCache.get(key);
  if (local) {
    if (local.expiresAtMs > now) {
      // Refresh LRU order
      localLruCache.delete(key);
      localLruCache.set(key, local);
      try {
        return JSON.parse(local.value) as T;
      } catch {
        localLruCache.delete(key);
      }
    } else {
      localLruCache.delete(key);
    }
  }

  const redis = getRedisConfig();
  if (!redis) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch(`${redis.url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${redis.token}` },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data?.result) return null;
    return JSON.parse(data.result) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function cacheSet(
  key: string,
  value: unknown,
  ttlSec = 3600
): Promise<void> {
  const serialized = JSON.stringify(value);
  if (localLruCache.size >= MAX_LOCAL_CACHE) {
    const oldestKey = localLruCache.keys().next().value;
    if (oldestKey !== undefined) localLruCache.delete(oldestKey);
  }
  localLruCache.set(key, {
    value: serialized,
    expiresAtMs: Date.now() + ttlSec * 1000,
  });

  const redis = getRedisConfig();
  if (!redis) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    await fetch(
      `${redis.url}/setex/${encodeURIComponent(key)}/${Math.max(1, Math.floor(ttlSec))}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'text/plain',
        },
        body: serialized,
        signal: controller.signal,
      }
    );
  } catch {
    // Non-fatal: local LRU already populated
  } finally {
    clearTimeout(timer);
  }
}

// ============================================================================
// 5. Idempotency Key Store & Timeout Helper
// ============================================================================

export function extractIdempotencyKey(
  headers: Record<string, string | string[] | undefined> | undefined
): string | null {
  if (!headers) return null;
  const raw = headers['idempotency-key'] ?? headers['x-idempotency-key'];
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (!val) return null;
  const cleaned = val.trim().slice(0, 128);
  return cleaned.length >= 8 ? cleaned : null;
}

export async function getIdempotentResponse<T>(
  scopeKey: string,
  idemKey: string
): Promise<{ status: number; body: T } | null> {
  return cacheGet<{ status: number; body: T }>(`idem:${scopeKey}:${idemKey}`);
}

export async function saveIdempotentResponse(
  scopeKey: string,
  idemKey: string,
  status: number,
  body: unknown,
  ttlSec = 300
): Promise<void> {
  await cacheSet(`idem:${scopeKey}:${idemKey}`, { status, body }, ttlSec);
}

export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  label = 'Operation'
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`${label} timed out after ${timeoutMs}ms`)),
          timeoutMs
        );
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
