import { ChapterMeta } from '../../types/ncert';
import { phy08Pyqs } from '../pyq/phy08Pyq';

export const phy08: ChapterMeta = {
  id: 'phy-ch8',
  code: '8',
  title: 'Gravitation',
  shortTitle: 'Gravitation',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 352,
  questions: [...phy08Pyqs],
};
