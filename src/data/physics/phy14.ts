import { ChapterMeta } from '../../types/ncert';
import { sp14Module } from '../sahilPhysics/sp14';

const combinedQuestions = [...sp14Module];

export const phy14: ChapterMeta = {
  id: 'phy-ch14',
  code: '14',
  title: 'Current Electricity',
  shortTitle: 'Current Electricity',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
