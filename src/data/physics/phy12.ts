import { ChapterMeta } from '../../types/ncert';
import { phy12Pyqs } from '../pyq/phy12Pyq';
import { sp12Module } from '../sahilPhysics/sp12';

const combinedQuestions = [...phy12Pyqs, ...sp12Module];

export const phy12: ChapterMeta = {
  id: 'phy-ch12',
  code: '12',
  title: 'Waves',
  shortTitle: 'Waves',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
