import { ChapterMeta } from '../../types/ncert';
import { phy06Pyqs } from '../pyq/phy06Pyq';
import { sp06Module } from '../sahilPhysics/sp06';

const combinedQuestions = [...phy06Pyqs, ...sp06Module];

export const phy06: ChapterMeta = {
  id: 'phy-ch6',
  code: '6',
  title: 'Center of Mass and Collision',
  shortTitle: 'COM & Collision',
  classLevel: 'Class XI',
  subject: 'physics',
  maxMarks: combinedQuestions.length * 4,
  questions: combinedQuestions,
};
