import { ChapterMeta } from '../../types/ncert';
import { phy01Pyqs } from '../pyq/phy01Pyq';
import { sp01Module } from '../sahilPhysics/sp01';

const combinedQuestions = [...phy01Pyqs, ...sp01Module];

export const phy01: ChapterMeta = {
  id: 'phy-ch1',
  code: '1',
  title: 'Units and Measurement',
  shortTitle: 'Units & Measurement',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
