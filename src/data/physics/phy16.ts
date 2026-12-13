import { ChapterMeta } from '../../types/ncert';
import { sp16Module } from '../sahilPhysics/sp16';

const combinedQuestions = [...sp16Module];

export const phy16: ChapterMeta = {
  id: 'phy-ch16',
  code: '16',
  title: 'Magnetic Effect of Current and Magnetism',
  shortTitle: 'Magnetism',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
