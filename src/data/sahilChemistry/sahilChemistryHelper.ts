import { Question } from '../../types/ncert';

/**
 * Compact tuple for Sahil Suggested Module (Chemistry):
 * [prompt, options, answer1to4, ref, explanation?, plainPrompt?]
 */
export type RawSahilChemistryTuple = [
  string,
  string[],
  number,
  string,
  string?,
  string?,
];

const STANDARD_IMG_OPTIONS = [
  'Option (1)',
  'Option (2)',
  'Option (3)',
  'Option (4)',
];

export function buildSahilChemistryModule(
  chapterId: string,
  tuples: RawSahilChemistryTuple[]
): Question[] {
  return tuples.map((t, idx) => {
    const num = idx + 1;
    const opts = t[1].length > 0 ? t[1] : STANDARD_IMG_OPTIONS;
    return {
      id: `${chapterId}-mod-${num}`,
      chapterId,
      section: 'module',
      number: num,
      prompt: t[0],
      options: opts,
      correctIndex: Math.max(0, Math.min(opts.length - 1, t[2] - 1)),
      ncertRef: t[3],
      explanation: t[4] || undefined,
      plainPrompt: t[5] || undefined,
    };
  });
}
