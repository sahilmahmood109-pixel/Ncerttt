import test from 'node:test';
import assert from 'node:assert/strict';
import sahilAiHandler from '../api/sahil-ai/ask.ts';
import mistakeNotesHandler from '../api/mistake-notes/generate.ts';
import ttsHandler from '../api/linewise/tts.ts';

function createMockRes() {
  const headers = new Map<string, string>();
  let statusCode = 200;
  let jsonBody: unknown = null;
  let ended = false;
  return {
    setHeader(name: string, value: string) {
      headers.set(name.toLowerCase(), value);
    },
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(body: unknown) {
      jsonBody = body;
      ended = true;
    },
    end() {
      ended = true;
    },
    getStatus: () => statusCode,
    getJson: () => jsonBody,
    isEnded: () => ended,
  };
}

test('AI and TTS Vercel handlers reject unauthenticated POST requests with 401', async () => {
  for (const handler of [sahilAiHandler, mistakeNotesHandler, ttsHandler]) {
    const res = createMockRes();
    await handler(
      { method: 'POST', headers: {}, body: {} },
      res
    );
    assert.equal(res.isEnded(), true);
    assert.equal(res.getStatus(), 401);
    const payload = res.getJson() as { error?: string };
    assert.equal(typeof payload?.error, 'string');
    assert.ok((payload?.error || '').length > 0);
  }
});
