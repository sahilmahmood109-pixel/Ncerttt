import type {
  MistakeEntry,
  QuestionAttempt,
  QuestionOverride,
  UserProgressState,
} from '../types/ncert';

export interface ReconcileOverridesResult {
  changed: boolean;
  nextProgress: UserProgressState;
  updatedAttempts: QuestionAttempt[];
  upsertedMistakes: MistakeEntry[];
  removedMistakeIds: string[];
  dailyDeltas: Record<
    string,
    { attempted: number; correct: number; incorrect: number; scoreDelta: number }
  >;
}

export function reconcileProgressWithOverrides(
  prev: UserProgressState,
  overridesMap: Record<string, QuestionOverride>,
  getCorrectIndex: (questionId: string) => number | undefined,
  nowIso = new Date().toISOString()
): ReconcileOverridesResult {
  let changed = false;
  const nextAttempts = { ...prev.attempts };
  const nextMistakes = { ...prev.mistakes };
  const nextDailyActivity = { ...prev.dailyActivity };

  const updatedAttempts: QuestionAttempt[] = [];
  const upsertedMistakes: MistakeEntry[] = [];
  const removedMistakeIds: string[] = [];
  const dailyDeltas: Record<
    string,
    { attempted: number; correct: number; incorrect: number; scoreDelta: number }
  > = {};

  for (const qId of Object.keys(overridesMap)) {
    const correctIndex = getCorrectIndex(qId);
    const existingAttempt = nextAttempts[qId];
    if (correctIndex === undefined || !existingAttempt) continue;

    const nowCorrect = existingAttempt.selectedIndex === correctIndex;
    if (existingAttempt.isCorrect === nowCorrect) continue;

    changed = true;
    const updatedAttempt: QuestionAttempt = {
      ...existingAttempt,
      isCorrect: nowCorrect,
      wrongCount: nowCorrect
        ? Math.max(0, existingAttempt.wrongCount - 1)
        : existingAttempt.wrongCount + 1,
    };
    nextAttempts[qId] = updatedAttempt;
    updatedAttempts.push(updatedAttempt);

    if (nowCorrect) {
      if (nextMistakes[qId]?.source === 'auto') {
        delete nextMistakes[qId];
        removedMistakeIds.push(qId);
      }
    } else {
      const existingMistake = nextMistakes[qId];
      const addedMistake: MistakeEntry = {
        questionId: qId,
        chapterId: existingAttempt.chapterId,
        addedAt: existingMistake?.addedAt ?? nowIso,
        lastReviewedAt: nowIso,
        status: 'needs-review',
        note: existingMistake?.note ?? prev.notes[qId] ?? '',
        source: existingMistake?.source ?? 'auto',
        wrongStreak: (existingMistake?.wrongStreak ?? 0) + 1,
        correctStreak: 0,
      };
      nextMistakes[qId] = addedMistake;
      upsertedMistakes.push(addedMistake);
    }

    const dayKey = existingAttempt.lastAttemptedAt?.slice(0, 10);
    if (dayKey && /^\d{4}-\d{2}-\d{2}$/.test(dayKey) && nextDailyActivity[dayKey]) {
      const day = nextDailyActivity[dayKey];
      const correctDelta = nowCorrect ? 1 : -1;
      const incorrectDelta = nowCorrect ? -1 : 1;
      const scoreDelta = nowCorrect ? 5 : -5;
      nextDailyActivity[dayKey] = {
        ...day,
        correct: Math.max(0, day.correct + correctDelta),
        incorrect: Math.max(0, day.incorrect + incorrectDelta),
        scoreDelta: day.scoreDelta + scoreDelta,
      };
      const existingDelta = dailyDeltas[dayKey] ?? {
        attempted: 0,
        correct: 0,
        incorrect: 0,
        scoreDelta: 0,
      };
      dailyDeltas[dayKey] = {
        attempted: 0,
        correct: existingDelta.correct + correctDelta,
        incorrect: existingDelta.incorrect + incorrectDelta,
        scoreDelta: existingDelta.scoreDelta + scoreDelta,
      };
    }
  }

  return {
    changed,
    nextProgress: changed
      ? {
          ...prev,
          attempts: nextAttempts,
          mistakes: nextMistakes,
          dailyActivity: nextDailyActivity,
        }
      : prev,
    updatedAttempts,
    upsertedMistakes,
    removedMistakeIds,
    dailyDeltas,
  };
}
