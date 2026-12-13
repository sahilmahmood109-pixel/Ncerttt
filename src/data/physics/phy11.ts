import { ChapterMeta } from '../../types/ncert';
import { phy11Pyqs } from '../pyq/phy11Pyq';
import { sp11Module } from '../sahilPhysics/sp11';

const combinedQuestions = [...phy11Pyqs, ...sp11Module];

export const phy11: ChapterMeta = {
  id: 'phy-ch11',
  code: '11',
  title: 'Oscillations',
  shortTitle: 'Oscillations',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
