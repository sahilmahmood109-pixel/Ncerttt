import { ChapterMeta } from '../../types/ncert';
import { phy04Pyqs } from '../pyq/phy04Pyq';
import { sp04Module } from '../sahilPhysics/sp04';

const combinedQuestions = [...phy04Pyqs, ...sp04Module];

export const phy04: ChapterMeta = {
  id: 'phy-ch4',
  code: '4',
  title: 'Laws of Motion',
  shortTitle: 'Laws of Motion',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
