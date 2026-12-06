import { ChapterMeta } from '../../types/ncert';
import { phy01Pyqs } from '../pyq/phy01Pyq';

export const phy01: ChapterMeta = {
  id: 'phy-ch1',
  code: '1',
  title: 'Units and Measurement',
  shortTitle: 'Units & Measurement',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 328,
  questions: [...phy01Pyqs],
};
