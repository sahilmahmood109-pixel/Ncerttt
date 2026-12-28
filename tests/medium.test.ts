import test from 'node:test';
import assert from 'node:assert/strict';
import { loadStudyMedium, saveStudyMedium } from '../src/utils/mediumStorage.ts';

test('Study medium defaults to English unconfirmed when window is unavailable', () => {
  const pref = loadStudyMedium('user-123');
  assert.equal(pref.medium, 'en');
  assert.equal(pref.confirmed, false);
});

test('saveStudyMedium returns confirmed preference object for Hindi and English', () => {
  const hi = saveStudyMedium('hi', 'user-123', true);
  assert.equal(hi.medium, 'hi');
  assert.equal(hi.confirmed, true);
  assert.ok(typeof hi.updatedAtIso === 'string' && hi.updatedAtIso.length > 0);

  const en = saveStudyMedium('en', 'user-123', true);
  assert.equal(en.medium, 'en');
  assert.equal(en.confirmed, true);
});
