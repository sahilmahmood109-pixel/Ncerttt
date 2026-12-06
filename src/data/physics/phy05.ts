import { ChapterMeta } from '../../types/ncert';
import { phy05Pyqs } from '../pyq/phy05Pyq';

export const phy05: ChapterMeta = {
  id: 'phy-ch5',
  code: '5',
  title: 'Work, Energy and Power',
  shortTitle: 'Work, Energy & Power',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 276,
  questions: [...phy05Pyqs],
};
