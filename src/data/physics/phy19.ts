import { ChapterMeta } from '../../types/ncert';
import { sp19Module } from '../sahilPhysics/sp19';

const combinedQuestions = [...sp19Module];

export const phy19: ChapterMeta = {
  id: 'phy-ch19',
  code: '19',
  title: 'Electromagnetic Waves',
  shortTitle: 'EM Waves',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
