import { ChapterMeta } from '../../types/ncert';
import { phy04Pyqs } from '../pyq/phy04Pyq';

export const phy04: ChapterMeta = {
  id: 'phy-ch4',
  code: '4',
  title: 'Laws of Motion',
  shortTitle: 'Laws of Motion',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 332,
  questions: [...phy04Pyqs],
};
