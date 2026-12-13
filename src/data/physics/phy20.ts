import { ChapterMeta } from '../../types/ncert';
import { sp20Module } from '../sahilPhysics/sp20';

const combinedQuestions = [...sp20Module];

export const phy20: ChapterMeta = {
  id: 'phy-ch20',
  code: '20',
  title: 'Ray Optics and Optical Instruments',
  shortTitle: 'Ray Optics',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
