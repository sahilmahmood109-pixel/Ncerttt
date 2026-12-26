import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CircuitBreaker,
  cacheGet,
  cacheSet,
  extractIdempotencyKey,
  getIdempotentResponse,
  getLatencyStats,
  recordApiLatency,
  saveIdempotentResponse,
  startSpan,
  withTimeout,
} from '../api/_lib/resilience.ts';
import healthHandler from '../api/health.ts';

test('startSpan propagates W3C traceparent traceId and generates valid traceparent', () => {
  const incoming = '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01';
  const span = startSpan('/api/test', incoming);
  assert.equal(span.traceId, '4bf92f3577b34da6a3ce929d0e0e4736');
  assert.match(span.traceparent, /^00-4bf92f3577b34da6a3ce929d0e0e4736-[0-9a-f]{16}-01$/);
});

test('CircuitBreaker trips to OPEN after threshold and recovers via HALF_OPEN', () => {
  const cb = new CircuitBreaker('test-upstream', {
    failureThreshold: 3,
    cooldownMs: 5000,
  });
  assert.equal(cb.canExecute(1000), true);
  cb.recordFailure(1000);
  cb.recordFailure(1000);
  assert.equal(cb.canExecute(1000), true);
  cb.recordFailure(1000);
  assert.equal(cb.getStatus(1000).state, 'OPEN');
  assert.equal(cb.canExecute(3000), false);
  // After cooldown passes, transitions to HALF_OPEN
  assert.equal(cb.canExecute(7000), true);
  assert.equal(cb.getStatus(7000).state, 'HALF_OPEN');
  cb.recordSuccess();
  assert.equal(cb.getStatus(7000).state, 'CLOSED');
});

test('cacheGet/cacheSet and idempotency keys deduplicate responses', async () => {
  await cacheSet('test:k1', { hello: 'world' }, 60);
  const hit = await cacheGet<{ hello: string }>('test:k1');
  assert.deepEqual(hit, { hello: 'world' });

  const key = extractIdempotencyKey({ 'idempotency-key': 'idem-12345678' });
  assert.equal(key, 'idem-12345678');
  await saveIdempotentResponse('route:u1', key!, 200, { answer: 'ok' }, 60);
  const idemHit = await getIdempotentResponse<{ answer: string }>('route:u1', key!);
  assert.deepEqual(idemHit, { status: 200, body: { answer: 'ok' } });
});

test('recordApiLatency computes p50, p95, p99 and health endpoint exposes metrics', () => {
  for (let i = 1; i <= 100; i++) {
    recordApiLatency('/api/unit-test-route', i * 10);
  }
  const stats = getLatencyStats()['/api/unit-test-route'];
  assert.equal(stats.count, 100);
  assert.equal(stats.p50Ms, 500);
  assert.equal(stats.p95Ms, 950);
  assert.equal(stats.p99Ms, 990);

  let statusCode = 0;
  let jsonBody: Record<string, unknown> | null = null;
  const headers: Record<string, string> = {};
  const res = {
    setHeader(k: string, v: string) {
      headers[k] = v;
    },
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(body: unknown) {
      jsonBody = body as Record<string, unknown>;
    },
    end() {},
  };
  healthHandler({ method: 'GET', headers: {} }, res);
  assert.equal(statusCode, 200);
  assert.equal(jsonBody?.['ok'], true);
  assert.ok(headers['X-Trace-Id']);
  assert.ok(jsonBody?.['latency']);
});

test('withTimeout rejects when operation exceeds deadline', async () => {
  await assert.rejects(
    () => withTimeout(new Promise((r) => setTimeout(r, 200)), 20, 'SlowCall'),
    /timed out after 20ms/
  );
});
