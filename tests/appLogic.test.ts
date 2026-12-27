import test from 'node:test';
import assert from 'node:assert/strict';
import { parseValidatedBackupProgress } from '../src/utils/backupValidation.ts';
import { reconcileProgressWithOverrides } from '../src/utils/overrideReconcile.ts';
import { flushPendingEditorEntries } from '../src/utils/editorFlush.ts';
import { applyAttemptEntries } from '../src/utils/attemptUpdater.ts';
import type {
  Question,
  QuestionOverride,
  UserProgressState,
} from '../src/types/ncert.ts';

function makeEmptyProgress(): UserProgressState {
  return {
    attempts: {},
    mistakes: {},
    bookmarks: [],
    notes: {},
    whiteboards: {},
    sessions: [],
    dailyActivity: {},
    flashcardStatuses: {},
    aiMistakeNotes: [],
    aiAnalyzedMistakes: {},
    dailyGoal: 50,
    blitzHighScore: 0,
    blitzBestStreak: 0,
    blitzGamesPlayed: 0,
  };
}

function makeQuestion(id: string, correctIndex = 1): Question {
  return {
    id,
    chapterId: 'ch-bio-1',
    section: 'mcq',
    number: 1,
    prompt: 'Sample NCERT question',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    ncertRef: 'NCERT Class 11 p. 1',
    explanation: 'Option B is correct.',
  };
}

// Item 1: Backup import validation
test('Item 1: parseValidatedBackupProgress rejects empty, primitive, and unrelated JSON', () => {
  for (const invalid of [
    null,
    'hello',
    42,
    [],
    {},
    { foo: 'bar', count: 3 },
    { attempts: 'not-an-object' },
    { bookmarks: 'not-an-array' },
  ]) {
    const res = parseValidatedBackupProgress(invalid);
    assert.equal(res.ok, false);
  }
});

test('Item 1: parseValidatedBackupProgress accepts valid backup payloads', () => {
  const res = parseValidatedBackupProgress({
    attempts: {
      q1: {
        questionId: 'q1',
        chapterId: 'ch-bio-1',
        section: 'mcq',
        selectedIndex: 1,
        isCorrect: true,
        wrongCount: 0,
        lastAttemptedAt: '2026-12-25T10:00:00.000Z',
      },
    },
    bookmarks: ['q1'],
    notes: { q1: 'Key NCERT line' },
    dailyGoal: 75,
  });

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.data.attempts.q1?.isCorrect, true);
  assert.deepEqual(res.data.bookmarks, ['q1']);
  assert.equal(res.data.notes.q1, 'Key NCERT line');
  assert.equal(res.data.dailyGoal, 75);
});

// Item 2: Answer-key overrides reconciliation
test('Item 2: reconcileProgressWithOverrides adds Mistake Notebook entry when correct becomes wrong and updates daily stats', () => {
  const prev = makeEmptyProgress();
  prev.attempts['q-bio-1'] = {
    questionId: 'q-bio-1',
    chapterId: 'ch-bio-1',
    section: 'mcq',
    selectedIndex: 1,
    isCorrect: true,
    attemptsCount: 1,
    wrongCount: 0,
    lastAttemptedAt: '2026-12-25T08:30:00.000Z',
  };
  prev.dailyActivity['2026-12-25'] = {
    date: '2026-12-25',
    attempted: 1,
    correct: 1,
    incorrect: 0,
    scoreDelta: 4,
  };

  const override: QuestionOverride = {
    questionId: 'q-bio-1',
    chapterId: 'ch-bio-1',
    section: 'mcq',
    prompt: 'Sample NCERT question',
    assertion: '',
    reason: '',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: 2,
    ncertRef: 'NCERT Class 11 p. 1',
    explanation: 'Corrected to Option C.',
    status: 'published',
    updatedByUid: 'admin-1',
    updatedAtIso: '2026-12-25T09:00:00.000Z',
  };

  const result = reconcileProgressWithOverrides(
    prev,
    { 'q-bio-1': override },
    () => 2,
    '2026-12-25T09:05:00.000Z'
  );

  assert.equal(result.changed, true);
  assert.equal(result.nextProgress.attempts['q-bio-1'].isCorrect, false);
  assert.equal(result.nextProgress.mistakes['q-bio-1']?.status, 'needs-review');
  assert.equal(result.nextProgress.mistakes['q-bio-1']?.wrongStreak, 1);
  assert.equal(result.upsertedMistakes.length, 1);
  assert.deepEqual(result.nextProgress.dailyActivity['2026-12-25'], {
    date: '2026-12-25',
    attempted: 1,
    correct: 0,
    incorrect: 1,
    scoreDelta: -1,
  });
  assert.deepEqual(result.dailyDeltas['2026-12-25'], {
    attempted: 0,
    correct: -1,
    incorrect: 1,
    scoreDelta: -5,
  });
});

test('Item 2: reconcileProgressWithOverrides clears auto mistake when wrong becomes correct', () => {
  const prev = makeEmptyProgress();
  prev.attempts['q-bio-2'] = {
    questionId: 'q-bio-2',
    chapterId: 'ch-bio-1',
    section: 'mcq',
    selectedIndex: 0,
    isCorrect: false,
    attemptsCount: 1,
    wrongCount: 1,
    lastAttemptedAt: '2026-12-25T08:30:00.000Z',
  };
  prev.mistakes['q-bio-2'] = {
    questionId: 'q-bio-2',
    chapterId: 'ch-bio-1',
    addedAt: '2026-12-25T08:30:00.000Z',
    lastReviewedAt: '2026-12-25T08:30:00.000Z',
    status: 'needs-review',
    note: '',
    source: 'auto',
    wrongStreak: 1,
    correctStreak: 0,
  };
  prev.dailyActivity['2026-12-25'] = {
    date: '2026-12-25',
    attempted: 1,
    correct: 0,
    incorrect: 1,
    scoreDelta: -1,
  };

  const override: QuestionOverride = {
    questionId: 'q-bio-2',
    chapterId: 'ch-bio-1',
    section: 'mcq',
    prompt: 'Sample NCERT question',
    assertion: '',
    reason: '',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: 0,
    ncertRef: 'NCERT Class 11 p. 1',
    explanation: 'Corrected to Option A.',
    status: 'published',
    updatedByUid: 'admin-1',
    updatedAtIso: '2026-12-25T09:00:00.000Z',
  };

  const result = reconcileProgressWithOverrides(
    prev,
    { 'q-bio-2': override },
    () => 0,
    '2026-12-25T09:05:00.000Z'
  );

  assert.equal(result.changed, true);
  assert.equal(result.nextProgress.attempts['q-bio-2'].isCorrect, true);
  assert.equal(result.nextProgress.mistakes['q-bio-2'], undefined);
  assert.deepEqual(result.removedMistakeIds, ['q-bio-2']);
  assert.equal(result.nextProgress.dailyActivity['2026-12-25'].correct, 1);
  assert.equal(result.nextProgress.dailyActivity['2026-12-25'].incorrect, 0);
  assert.equal(result.nextProgress.dailyActivity['2026-12-25'].scoreDelta, 4);
});

// Item 5: Sign-out flushes pending notes and whiteboards BEFORE signOut
test('Item 5: flushPendingEditorEntries awaits all note and whiteboard saves before sign-out completes', async () => {
  const events: string[] = [];
  const errors: unknown[] = [];

  const beforeSignOut = async () => {
    await flushPendingEditorEntries({
      noteEntries: [['q1', { uid: 'u1', note: 'Remember enzyme cofactors' }]],
      whiteboardEntries: [
        [
          'q2',
          {
            uid: 'u1',
            whiteboard: null,
          },
        ],
      ],
      hasMistake: (id) => id === 'q1',
      saveNote: async (_uid, qid, note, hasMistake) => {
        await new Promise((r) => setTimeout(r, 10));
        events.push(`note:${qid}:${note}:${hasMistake}`);
      },
      saveWhiteboard: async (_uid, qid) => {
        await new Promise((r) => setTimeout(r, 10));
        events.push(`wb:${qid}`);
      },
      onError: (err) => errors.push(err),
    });
  };

  await beforeSignOut();
  events.push('signOut');

  assert.equal(errors.length, 0);
  assert.equal(events[events.length - 1], 'signOut');
  assert.ok(events.includes('note:q1:Remember enzyme cofactors:true'));
  assert.ok(events.includes('wb:q2'));
});

test('Item 5: flushPendingEditorEntries reports write failures instead of swallowing silently', async () => {
  const errors: unknown[] = [];
  await flushPendingEditorEntries({
    noteEntries: [['q1', { uid: 'u1', note: 'Unsaved note' }]],
    whiteboardEntries: [],
    hasMistake: () => false,
    saveNote: async () => {
      throw new Error('permission-denied');
    },
    saveWhiteboard: async () => undefined,
    onError: (err) => errors.push(err),
  });

  assert.equal(errors.length, 1);
  assert.match(String(errors[0]), /permission-denied/);
});

// Item 8: Shared attempt/mistake/streak helper
test('Item 8: applyAttemptEntries handles single wrong attempt and batch mastery transition', () => {
  const q1 = makeQuestion('q1', 1);
  const q2 = makeQuestion('q2', 2);

  // First: single wrong attempt on q1
  const step1 = applyAttemptEntries(
    makeEmptyProgress(),
    [{ question: q1, selectedIndex: 0 }],
    '2026-12-25',
    '2026-12-25T10:00:00.000Z'
  );

  assert.equal(step1.nextProgress.attempts.q1.isCorrect, false);
  assert.equal(step1.nextProgress.mistakes.q1.status, 'needs-review');
  assert.equal(step1.nextProgress.mistakes.q1.wrongStreak, 1);
  assert.equal(step1.nextDayAttempted, 1);
  assert.deepEqual(step1.dayDelta, {
    attempted: 1,
    correct: 0,
    incorrect: 1,
    scoreDelta: -1,
  });

  // Batch: 2 consecutive correct answers on q1 -> mastered, plus 1 correct on q2
  const step2 = applyAttemptEntries(
    step1.nextProgress,
    [
      { question: q1, selectedIndex: 1 },
      { question: q1, selectedIndex: 1 },
      { question: q2, selectedIndex: 2 },
    ],
    '2026-12-25',
    '2026-12-25T10:05:00.000Z'
  );

  assert.equal(step2.nextProgress.mistakes.q1.status, 'mastered');
  assert.equal(step2.nextProgress.mistakes.q1.correctStreak, 2);
  assert.equal(step2.nextProgress.attempts.q2.isCorrect, true);
  assert.equal(step2.previousDayAttempted, 1);
  assert.equal(step2.nextDayAttempted, 4);
  assert.deepEqual(step2.dayDelta, {
    attempted: 3,
    correct: 3,
    incorrect: 0,
    scoreDelta: 12,
  });
  assert.equal(step2.lastQuestion.id, 'q2');
});
