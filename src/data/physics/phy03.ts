import { ChapterMeta } from '../../types/ncert';
import { phy03Pyqs } from '../pyq/phy03Pyq';

export const phy03: ChapterMeta = {
  id: 'phy-ch3',
  code: '3',
  title: 'Motion in a Plane',
  shortTitle: 'Motion in a Plane',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 300,
  questions: [...phy03Pyqs],
};
