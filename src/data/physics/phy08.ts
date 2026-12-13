import { ChapterMeta } from '../../types/ncert';
import { phy08Pyqs } from '../pyq/phy08Pyq';
import { sp08Module } from '../sahilPhysics/sp08';

const combinedQuestions = [...phy08Pyqs, ...sp08Module];

export const phy08: ChapterMeta = {
  id: 'phy-ch8',
  code: '8',
  title: 'Gravitation',
  shortTitle: 'Gravitation',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
