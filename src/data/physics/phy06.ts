import { ChapterMeta } from '../../types/ncert';
import { phy06Pyqs } from '../pyq/phy06Pyq';

export const phy06: ChapterMeta = {
  id: 'phy-ch6',
  code: '6',
  title: 'Center of Mass and Collision',
  shortTitle: 'Center of Mass & Collision',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 228,
  questions: [...phy06Pyqs],
};
