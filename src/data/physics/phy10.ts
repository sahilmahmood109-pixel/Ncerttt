import { ChapterMeta } from '../../types/ncert';
import { phy10Pyqs } from '../pyq/phy10Pyq';

export const phy10: ChapterMeta = {
  id: 'phy-ch10',
  code: '10',
  title: 'Heat and Thermodynamics',
  shortTitle: 'Heat & Thermodynamics',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: 652,
  questions: [...phy10Pyqs],
};
