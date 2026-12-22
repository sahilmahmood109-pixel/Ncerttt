import test from 'node:test';
import assert from 'node:assert/strict';
import { measureAndCleanMp3Buffer } from '../serverEdgeTts.ts';

test('measureAndCleanMp3Buffer skips false sync bytes and parses valid MPEG1 Layer3 frame', () => {
  // False sync header (0xFF 0xE0 0xFF 0x00 -> invalid bitrate index 15) followed by valid frame:
  // 0xFF 0xFB 0x90 0x00 -> MPEG1 (version=3), Layer3 (layer=1), 128kbps (idx=9), 44100Hz (idx=0) => frameSize = 417 bytes
  const validHeader = Buffer.from([0xff, 0xfb, 0x90, 0x00]);
  const validFrame = Buffer.concat([validHeader, Buffer.alloc(417 - 4, 0x11)]);
  const withGarbagePrefix = Buffer.concat([Buffer.from([0xff, 0xe0, 0xff, 0x00]), validFrame]);

  const parsed = measureAndCleanMp3Buffer(withGarbagePrefix);
  assert.equal(parsed.frameCount, 1);
  assert.equal(parsed.framesBuffer.length, 417);
  assert.ok(parsed.durationMs > 25 && parsed.durationMs < 27);
});
