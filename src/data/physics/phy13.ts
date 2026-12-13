import { ChapterMeta } from '../../types/ncert';
import { sp13Module } from '../sahilPhysics/sp13';

const combinedQuestions = [...sp13Module];

export const phy13: ChapterMeta = {
  id: 'phy-ch13',
  code: '13',
  title: 'Electrostatics',
  shortTitle: 'Electrostatics',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
