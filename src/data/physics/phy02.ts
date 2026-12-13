import { ChapterMeta } from '../../types/ncert';
import { phy02Pyqs } from '../pyq/phy02Pyq';
import { sp02Module } from '../sahilPhysics/sp02';

const combinedQuestions = [...phy02Pyqs, ...sp02Module];

export const phy02: ChapterMeta = {
  id: 'phy-ch2',
  code: '2',
  title: 'Motion in a Straight Line',
  shortTitle: 'Motion in Straight Line',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
