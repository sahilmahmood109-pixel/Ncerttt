import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatErrorReportForCopy,
  getRecentErrorLogs,
  reportClientError,
} from '../src/utils/errorMonitor.ts';

function createMockStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

test('reportClientError persists and deduplicates recent error logs', () => {
  const mockStorage = createMockStorage();
  (globalThis as unknown as { window: unknown }).window = {
    localStorage: mockStorage,
    location: { pathname: '/practice', href: 'https://ncerttt.vercel.app/practice' },
  };

  reportClientError('unit-test', new Error('Sample boom 1'));
  reportClientError('unit-test', new Error('Sample boom 1'));
  reportClientError('unit-test', new Error('Sample boom 2'));

  const logs = getRecentErrorLogs();
  assert.equal(logs.length, 2);
  assert.equal(logs[0].message, 'Sample boom 2');
  assert.equal(logs[1].message, 'Sample boom 1');

  const formatted = JSON.parse(formatErrorReportForCopy('Sample boom 2')) as {
    latestError: string;
    recentLogs: unknown[];
  };
  assert.equal(formatted.latestError, 'Sample boom 2');
  assert.equal(formatted.recentLogs.length, 2);
});
