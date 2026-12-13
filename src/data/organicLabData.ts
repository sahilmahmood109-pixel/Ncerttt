import type { ChemNode } from '../components/OrganicChemRenderer';
import { ORGANIC_ANSWERS_P1, ORGANIC_QUESTIONS_P1 } from './organicLabPart1';
import { ORGANIC_ANSWERS_P2, ORGANIC_QUESTIONS_P2 } from './organicLabPart2';
import { ORGANIC_ANSWERS_P3, ORGANIC_QUESTIONS_P3 } from './organicLabPart3';
import { ORGANIC_ANSWERS_P4, ORGANIC_QUESTIONS_P4 } from './organicLabPart4';

/**
 * Combined HD Vector NCERT Organic Conversions Database
 * - 220 Question Blocks (1..220)
 * - 328 Tap-to-Reveal Solutions (1..328)
 */
export const ORGANIC_LAB_QUESTIONS: Record<number, ChemNode[]> = {
  ...ORGANIC_QUESTIONS_P1,
  ...ORGANIC_QUESTIONS_P2,
  ...ORGANIC_QUESTIONS_P3,
  ...ORGANIC_QUESTIONS_P4,
};

export const ORGANIC_LAB_ANSWERS: Record<number, ChemNode[]> = {
  ...ORGANIC_ANSWERS_P1,
  ...ORGANIC_ANSWERS_P2,
  ...ORGANIC_ANSWERS_P3,
  ...ORGANIC_ANSWERS_P4,
};
