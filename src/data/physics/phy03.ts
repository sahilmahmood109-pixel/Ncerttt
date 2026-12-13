import { ChapterMeta } from '../../types/ncert';
import { phy03Pyqs } from '../pyq/phy03Pyq';
import { sp03Module } from '../sahilPhysics/sp03';

const combinedQuestions = [...phy03Pyqs, ...sp03Module];

export const phy03: ChapterMeta = {
  id: 'phy-ch3',
  code: '3',
  title: 'Motion in a Plane',
  shortTitle: 'Motion in a Plane',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
