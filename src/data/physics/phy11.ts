import { ChapterMeta } from '../../types/ncert';
import { phy11Pyqs } from '../pyq/phy11Pyq';

export const phy11: ChapterMeta = {
  id: 'phy-ch11',
  code: '11',
  title: 'Oscillations',
  shortTitle: 'Oscillations',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 340,
  questions: [...phy11Pyqs],
};
