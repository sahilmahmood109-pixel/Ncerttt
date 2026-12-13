import { ChapterMeta } from '../../types/ncert';
import { sp22Module } from '../sahilPhysics/sp22';

const combinedQuestions = [...sp22Module];

export const phy22: ChapterMeta = {
  id: 'phy-ch22',
  code: '22',
  title: 'Photoelectric Effect and Matter Waves',
  shortTitle: 'Dual Nature & Matter Waves',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
