import { ChapterMeta } from '../../types/ncert';
import { phy09Pyqs } from '../pyq/phy09Pyq';
import { sp09Module } from '../sahilPhysics/sp09';

const combinedQuestions = [...phy09Pyqs, ...sp09Module];

export const phy09: ChapterMeta = {
  id: 'phy-ch9',
  code: '9',
  title: 'Properties of Matter',
  shortTitle: 'Properties of Matter',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
