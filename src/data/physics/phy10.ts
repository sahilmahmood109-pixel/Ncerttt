import { ChapterMeta } from '../../types/ncert';
import { phy10Pyqs } from '../pyq/phy10Pyq';
import { sp10Module } from '../sahilPhysics/sp10';

const combinedQuestions = [...phy10Pyqs, ...sp10Module];

export const phy10: ChapterMeta = {
  id: 'phy-ch10',
  code: '10',
  title: 'Heat and Thermodynamics',
  shortTitle: 'Heat & Thermodynamics',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
