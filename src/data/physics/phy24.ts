import { ChapterMeta } from '../../types/ncert';
import { sp24Module } from '../sahilPhysics/sp24';

const combinedQuestions = [...sp24Module];

export const phy24: ChapterMeta = {
  id: 'phy-ch24',
  code: '24',
  title: 'Atomic Structure',
  shortTitle: 'Atomic Structure',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
