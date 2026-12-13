import { ChapterMeta } from '../../types/ncert';
import { sp17Module } from '../sahilPhysics/sp17';

const combinedQuestions = [...sp17Module];

export const phy17: ChapterMeta = {
  id: 'phy-ch17',
  code: '17',
  title: 'Electromagnetic Induction',
  shortTitle: 'EMI',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
