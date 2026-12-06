import { ChapterMeta } from '../../types/ncert';
import { phy07Pyqs } from '../pyq/phy07Pyq';

export const phy07: ChapterMeta = {
  id: 'phy-ch7',
  code: '7',
  title: 'Rotational Motion',
  shortTitle: 'Rotational Motion',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 432,
  questions: [...phy07Pyqs],
};
