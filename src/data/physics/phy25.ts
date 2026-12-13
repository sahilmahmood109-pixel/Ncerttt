import { ChapterMeta } from '../../types/ncert';
import { sp25Module } from '../sahilPhysics/sp25';

const combinedQuestions = [...sp25Module];

export const phy25: ChapterMeta = {
  id: 'phy-ch25',
  code: '25',
  title: 'Semiconductor Electronics',
  shortTitle: 'Semiconductors',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
