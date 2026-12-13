import { ChapterMeta } from '../../types/ncert';
import { sp15Module } from '../sahilPhysics/sp15';

const combinedQuestions = [...sp15Module];

export const phy15: ChapterMeta = {
  id: 'phy-ch15',
  code: '15',
  title: 'Capacitor',
  shortTitle: 'Capacitor',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
