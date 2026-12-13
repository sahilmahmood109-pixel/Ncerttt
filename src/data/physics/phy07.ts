import { ChapterMeta } from '../../types/ncert';
import { phy07Pyqs } from '../pyq/phy07Pyq';
import { sp07Module } from '../sahilPhysics/sp07';

const combinedQuestions = [...phy07Pyqs, ...sp07Module];

export const phy07: ChapterMeta = {
  id: 'phy-ch7',
  code: '7',
  title: 'Rotational Motion',
  shortTitle: 'Rotational Motion',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
