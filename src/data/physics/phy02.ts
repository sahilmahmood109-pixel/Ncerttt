import { ChapterMeta } from '../../types/ncert';
import { phy02Pyqs } from '../pyq/phy02Pyq';

export const phy02: ChapterMeta = {
  id: 'phy-ch2',
  code: '2',
  title: 'Motion in a Straight Line',
  shortTitle: 'Motion in Straight Line',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 264,
  questions: [...phy02Pyqs],
};
