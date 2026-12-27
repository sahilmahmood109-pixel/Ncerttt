import type {
  MistakeEntry,
  MistakeStatus,
  Question,
  QuestionAttempt,
  UserProgressState,
} from '../types/ncert';

export interface AttemptEntryInput {
  question: Question;
  selectedIndex: number;
}

export interface ApplyAttemptEntriesResult {
  nextProgress: UserProgressState;
  updatedAttempts: QuestionAttempt[];
  updatedMistakes: MistakeEntry[];
  lastQuestion: Question;
  dayDelta: {
    attempted: number;
    correct: number;
    incorrect: number;
    scoreDelta: number;
  };
  previousDayAttempted: number;
  nextDayAttempted: number;
}

export function applyAttemptEntries(
  prev: UserProgressState,
  entries: AttemptEntryInput[],
  todayKey: string,
  nowIso = new Date().toISOString()
): ApplyAttemptEntriesResult {
  const nextAttempts = { ...prev.attempts };
  const nextMistakes = { ...prev.mistakes };
  const attemptsMap = new Map<string, QuestionAttempt>();
  const mistakesMap = new Map<string, MistakeEntry>();

  let deltaAttempted = 0;
  let deltaCorrect = 0;
  let deltaIncorrect = 0;
  let deltaScore = 0;
  let lastQuestion = entries[entries.length - 1].question;

  for (const { question, selectedIndex } of entries) {
    const isCorrect = selectedIndex === question.correctIndex;
    const existingAttempt = nextAttempts[question.id];
    const nextAttempt: QuestionAttempt = {
      questionId: question.id,
      chapterId: question.chapterId,
      section: question.section,
      selectedIndex,
      isCorrect,
      attemptsCount: (existingAttempt?.attemptsCount ?? 0) + 1,
      wrongCount: (existingAttempt?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
      lastAttemptedAt: nowIso,
    };
    nextAttempts[question.id] = nextAttempt;
    attemptsMap.set(question.id, nextAttempt);

    deltaAttempted += 1;
    if (isCorrect) {
      deltaCorrect += 1;
      deltaScore += 4;
    } else {
      deltaIncorrect += 1;
      deltaScore -= 1;
    }

    const existingMistake = nextMistakes[question.id];
    if (!isCorrect) {
      const updatedMistake: MistakeEntry = {
        questionId: question.id,
        chapterId: question.chapterId,
        addedAt: existingMistake?.addedAt ?? nowIso,
        lastReviewedAt: nowIso,
        status: 'needs-review',
        note: existingMistake?.note ?? prev.notes[question.id] ?? '',
        source: existingMistake?.source ?? 'auto',
        wrongStreak: (existingMistake?.wrongStreak ?? 0) + 1,
        correctStreak: 0,
      };
      nextMistakes[question.id] = updatedMistake;
      mistakesMap.set(question.id, updatedMistake);
    } else if (existingMistake && existingMistake.status !== 'mastered') {
      const nextCorrectStreak = existingMistake.correctStreak + 1;
      const nextStatus: MistakeStatus =
        nextCorrectStreak >= 2 ? 'mastered' : 'practicing';
      const updatedMistake: MistakeEntry = {
        ...existingMistake,
        lastReviewedAt: nowIso,
        status: nextStatus,
        correctStreak: nextCorrectStreak,
        wrongStreak: 0,
      };
      nextMistakes[question.id] = updatedMistake;
      mistakesMap.set(question.id, updatedMistake);
    }

    lastQuestion = question;
  }

  const existingDay = prev.dailyActivity[todayKey] ?? {
    date: todayKey,
    attempted: 0,
    correct: 0,
    incorrect: 0,
    scoreDelta: 0,
  };
  const nextDay = {
    ...existingDay,
    attempted: existingDay.attempted + deltaAttempted,
    correct: existingDay.correct + deltaCorrect,
    incorrect: existingDay.incorrect + deltaIncorrect,
    scoreDelta: existingDay.scoreDelta + deltaScore,
  };

  const nextProgress: UserProgressState = {
    ...prev,
    attempts: nextAttempts,
    dailyActivity: {
      ...prev.dailyActivity,
      [todayKey]: nextDay,
    },
    mistakes: nextMistakes,
    lastVisitedChapterId: lastQuestion.chapterId,
    lastVisitedQuestionId: lastQuestion.id,
  };

  return {
    nextProgress,
    updatedAttempts: Array.from(attemptsMap.values()),
    updatedMistakes: Array.from(mistakesMap.values()),
    lastQuestion,
    dayDelta: {
      attempted: deltaAttempted,
      correct: deltaCorrect,
      incorrect: deltaIncorrect,
      scoreDelta: deltaScore,
    },
    previousDayAttempted: existingDay.attempted,
    nextDayAttempted: nextDay.attempted,
  };
}
