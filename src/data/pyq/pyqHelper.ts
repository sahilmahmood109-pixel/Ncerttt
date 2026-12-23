import { Question } from '../../types/ncert';

export type RawPyqTuple = [
  prompt: string,
  options: [string, string, string, string],
  answerNumber: 1 | 2 | 3 | 4,
  examYearAndTopic: string,
  explanation: string
];

export function buildChapterPyqs(
  chapterId: string,
  items: RawPyqTuple[],
  startNumber = 1
): Question[] {
  return items.map(([prompt, options, answerNumber, examYearAndTopic, explanation], idx) => ({
    id: `${chapterId}-pyq-${startNumber + idx}`,
    chapterId,
    section: 'pyq',
    number: startNumber + idx,
    prompt,
    options,
    correctIndex: answerNumber - 1,
    ncertRef: examYearAndTopic,
    explanation,
  }));
}
