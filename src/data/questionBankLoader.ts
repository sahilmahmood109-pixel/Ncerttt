export type QuestionBankModule = typeof import('./index');

let cachedModule: QuestionBankModule | null = null;
let pendingPromise: Promise<QuestionBankModule> | null = null;

/**
 * Loads the full 16,000+ question bank lazily in a single shared chunk so the
 * initial Dashboard paints immediately without downloading or parsing 8 MB of data.
 */
export function loadQuestionBank(): Promise<QuestionBankModule> {
  if (cachedModule) {
    return Promise.resolve(cachedModule);
  }
  if (!pendingPromise) {
    pendingPromise = import('./index').then((mod) => {
      cachedModule = mod;
      return mod;
    });
  }
  return pendingPromise;
}

export function getLoadedQuestionBank(): QuestionBankModule | null {
  return cachedModule;
}
