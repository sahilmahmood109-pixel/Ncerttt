import { ChapterMeta } from '../../types/ncert';
import { sp23Module } from '../sahilPhysics/sp23';

const combinedQuestions = [...sp23Module];

export const phy23: ChapterMeta = {
  id: 'phy-ch23',
  code: '23',
  title: 'Nuclear Physics and Radioactivity',
  shortTitle: 'Nuclear Physics',
  classLevel: 'Class XII',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
