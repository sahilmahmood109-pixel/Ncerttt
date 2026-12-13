import { ChapterMeta } from '../../types/ncert';
import { sp21Module } from '../sahilPhysics/sp21';

const combinedQuestions = [...sp21Module];

export const phy21: ChapterMeta = {
  id: 'phy-ch21',
  code: '21',
  title: 'Wave Optics',
  shortTitle: 'Wave Optics',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
