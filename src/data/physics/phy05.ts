import { ChapterMeta } from '../../types/ncert';
import { phy05Pyqs } from '../pyq/phy05Pyq';
import { sp05Module } from '../sahilPhysics/sp05';

const combinedQuestions = [...phy05Pyqs, ...sp05Module];

export const phy05: ChapterMeta = {
  id: 'phy-ch5',
  code: '5',
  title: 'Work, Energy and Power',
  shortTitle: 'Work, Energy & Power',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
