import { ChapterMeta } from '../../types/ncert';
import { sp05bModule } from '../sahilPhysics/sp05b';

const combinedQuestions = [...sp05bModule];

export const phy05b: ChapterMeta = {
  id: 'phy-ch5b',
  code: '5B',
  title: 'Circular Motion',
  shortTitle: 'Circular Motion',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
