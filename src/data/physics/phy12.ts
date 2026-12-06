import { ChapterMeta } from '../../types/ncert';
import { phy12Pyqs } from '../pyq/phy12Pyq';

export const phy12: ChapterMeta = {
  id: 'phy-ch12',
  code: '12',
  title: 'Waves',
  shortTitle: 'Waves',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 368,
  questions: [...phy12Pyqs],
};
