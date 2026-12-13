import { ChapterMeta } from '../../types/ncert';
import { sp00Module } from '../sahilPhysics/sp00';

const combinedQuestions = [...sp00Module];

export const phy00: ChapterMeta = {
  id: 'phy-ch0',
  code: '0',
  title: 'Basic Mathematics and Vectors',
  shortTitle: 'Basic Maths & Vectors',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
