import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkUserRateLimit,
  verifyFirebaseUserToken,
} from '../api/_lib/authAndRateLimit.ts';

test('verifyFirebaseUserToken rejects missing or malformed tokens with 401', async () => {
  const missing = await verifyFirebaseUserToken(undefined);
  assert.equal(missing.ok, false);
  if (!missing.ok) {
    assert.equal(missing.status, 401);
  }

  const nonBearer = await verifyFirebaseUserToken('Basic abc123');
  assert.equal(nonBearer.ok, false);
  if (!nonBearer.ok) {
    assert.equal(nonBearer.status, 401);
  }

  const malformed = await verifyFirebaseUserToken('Bearer not.a.valid.jwt.format');
  assert.equal(malformed.ok, false);
  if (!malformed.ok) {
    assert.equal(malformed.status, 401);
  }
});

test('checkUserRateLimit enforces limits per user and bucket independently', () => {
  const u1a = checkUserRateLimit('unit-bucket-a', 'user-1', 2, 60_000);
  const u1b = checkUserRateLimit('unit-bucket-a', 'user-1', 2, 60_000);
  const u1c = checkUserRateLimit('unit-bucket-a', 'user-1', 2, 60_000);
  const u2a = checkUserRateLimit('unit-bucket-a', 'user-2', 2, 60_000);
  const u1OtherBucket = checkUserRateLimit('unit-bucket-b', 'user-1', 2, 60_000);

  assert.equal(u1a.allowed, true);
  assert.equal(u1b.allowed, true);
  assert.equal(u1c.allowed, false);
  if (!u1c.allowed) {
    assert.ok(u1c.retryAfterSec >= 1);
  }
  assert.equal(u2a.allowed, true);
  assert.equal(u1OtherBucket.allowed, true);
});
