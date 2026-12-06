import { ChapterMeta } from '../../types/ncert';
import { phy09Pyqs } from '../pyq/phy09Pyq';

export const phy09: ChapterMeta = {
  id: 'phy-ch9',
  code: '9',
  title: 'Properties of Matter',
  shortTitle: 'Properties of Matter',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 272,
  questions: [...phy09Pyqs],
};
