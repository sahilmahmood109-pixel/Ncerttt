import { ChapterMeta } from '../../types/ncert';
import { sp18Module } from '../sahilPhysics/sp18';

const combinedQuestions = [...sp18Module];

export const phy18: ChapterMeta = {
  id: 'phy-ch18',
  code: '18',
  title: 'Alternating Current',
  shortTitle: 'Alternating Current',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
