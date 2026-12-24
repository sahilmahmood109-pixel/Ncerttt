import test from 'node:test';
import assert from 'node:assert/strict';
import { NEET_ARCHIVE_BIO_PYQS } from '../src/data/pyq/neetArchiveBioPyqs.ts';
import { NEET_ARCHIVE_CHEM_PYQS } from '../src/data/pyq/neetArchiveChemPyqs.ts';
import { NEET_ARCHIVE_PHY_PYQS } from '../src/data/pyq/neetArchivePhyPyqs.ts';

test('NEET archive PYQs contain no ExamGOAL/PYQ PDF/Scan QR artifacts and have valid 4 options', () => {
  const allMaps = [NEET_ARCHIVE_BIO_PYQS, NEET_ARCHIVE_CHEM_PYQS, NEET_ARCHIVE_PHY_PYQS];
  let total = 0;
  for (const map of allMaps) {
    for (const [chapterId, rows] of Object.entries(map)) {
      assert.ok(chapterId.length > 0);
      for (const [prompt, options, answerNum, ref] of rows) {
        total++;
        assert.ok(prompt.trim().length >= 5, `Empty prompt in ${chapterId}`);
        assert.equal(options.length, 4, `Expected 4 options in ${chapterId}`);
        for (const opt of options) {
          assert.ok(opt.trim().length > 0, `Empty option in ${chapterId}`);
          assert.ok(!/pyq\s*pdf|examgoal|scan\s*qr|https?:\/\//i.test(opt), `Unclean option in ${chapterId}: ${opt}`);
        }
        assert.ok(!/pyq\s*pdf|examgoal|scan\s*qr|https?:\/\//i.test(prompt), `Unclean prompt in ${chapterId}`);
        assert.ok(!prompt.includes('**'), `Unexpected ** stars in ${chapterId}: ${prompt.slice(0, 80)}`);
        if (/match\s+list|match\s+column|match\s+the/i.test(prompt) && !prompt.includes('[[IMG:')) {
          assert.ok(prompt.includes('[[TABLE]]'), `Unconverted Match table in ${chapterId}: ${prompt.slice(0, 80)}`);
        }
        assert.ok(answerNum >= 1 && answerNum <= 4, `Invalid answer ${answerNum} in ${chapterId}`);
        assert.ok(ref.trim().length > 0, `Missing ref in ${chapterId}`);
      }
    }
  }
  assert.ok(total > 6000, `Expected >6000 archive PYQs, got ${total}`);
});
