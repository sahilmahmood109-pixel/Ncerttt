import { AR_STANDARD_OPTIONS, Question, TF_OPTIONS } from '../types/ncert';
import { NCERT_EXPLANATIONS } from './explanations';

export function tf(
  chapterId: string,
  number: number,
  prompt: string,
  isTrue: boolean,
  ncertRef: string
): Question {
  const id = `${chapterId}-s1-${number}`;
  return {
    id,
    chapterId,
    section: 'liners',
    number,
    prompt,
    options: TF_OPTIONS,
    correctIndex: isTrue ? 0 : 1,
    ncertRef,
    explanation:
      NCERT_EXPLANATIONS[id] ??
      (isTrue
        ? `Correct answer is True (T). Reference: ${ncertRef}.`
        : `Correct answer is False (F). Check the exact wording in ${ncertRef}.`),
  };
}

export function ar(
  chapterId: string,
  number: number,
  assertion: string,
  reason: string,
  answerNumber: 1 | 2 | 3 | 4
): Question {
  const id = `${chapterId}-s2-${number}`;
  const fallbackExplanations: Record<1 | 2 | 3 | 4, string> = {
    1: 'Option (1): Both Assertion (A) and Reason (R) are true, and Reason correctly explains Assertion.',
    2: 'Option (2): Both Assertion (A) and Reason (R) are true, but Reason is not the correct explanation of Assertion.',
    3: 'Option (3): Assertion (A) is true, whereas Reason (R) is false.',
    4: 'Option (4): Both Assertion (A) and Reason (R) are false statements.',
  };

  return {
    id,
    chapterId,
    section: 'ar',
    number,
    prompt: assertion,
    assertion,
    reason,
    options: AR_STANDARD_OPTIONS,
    correctIndex: answerNumber - 1,
    explanation: NCERT_EXPLANATIONS[id] ?? fallbackExplanations[answerNumber],
  };
}

export function mcq(
  chapterId: string,
  number: number,
  prompt: string,
  options: [string, string, string, string],
  answerNumber: 1 | 2 | 3 | 4,
  explanation: string,
  diagramKey?: string
): Question {
  return {
    id: `${chapterId}-s3-${number}`,
    chapterId,
    section: 'mcq',
    number,
    prompt,
    options,
    correctIndex: answerNumber - 1,
    explanation,
    diagramKey,
  };
}

export function pyq(
  chapterId: string,
  number: number,
  prompt: string,
  options: [string, string, string, string],
  answerNumber: 1 | 2 | 3 | 4,
  examYearAndTopic: string,
  explanation: string,
  diagramKey?: string
): Question {
  return {
    id: `${chapterId}-pyq-${number}`,
    chapterId,
    section: 'pyq',
    number,
    prompt,
    options,
    correctIndex: answerNumber - 1,
    ncertRef: examYearAndTopic,
    explanation,
    diagramKey,
  };
}

