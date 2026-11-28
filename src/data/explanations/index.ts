import { ZOOLOGY_EXPLANATIONS_1 } from './zoology1';
import { ZOOLOGY_EXPLANATIONS_2 } from './zoology2';
import { ZOOLOGY_EXPLANATIONS_3 } from './zoology3';
import { ZOOLOGY_EXPLANATIONS_4 } from './zoology4';
import { BOTANY_EXPLANATIONS_1 } from './botany1';
import { BOTANY_EXPLANATIONS_2 } from './botany2';
import { BOTANY_EXPLANATIONS_3 } from './botany3';
import { BOTANY_EXPLANATIONS_4 } from './botany4';
import { CHEMISTRY_EXPLANATIONS_1 } from './chemistry1';
import { CHEMISTRY_EXPLANATIONS_2 } from './chemistry2';
import { CHEMISTRY_EXPLANATIONS_3 } from './chemistry3';
import { CHEMISTRY_EXPLANATIONS_4 } from './chemistry4';

export const NCERT_EXPLANATIONS: Record<string, string> = {
  ...ZOOLOGY_EXPLANATIONS_1,
  ...ZOOLOGY_EXPLANATIONS_2,
  ...ZOOLOGY_EXPLANATIONS_3,
  ...ZOOLOGY_EXPLANATIONS_4,
  ...BOTANY_EXPLANATIONS_1,
  ...BOTANY_EXPLANATIONS_2,
  ...BOTANY_EXPLANATIONS_3,
  ...BOTANY_EXPLANATIONS_4,
  ...CHEMISTRY_EXPLANATIONS_1,
  ...CHEMISTRY_EXPLANATIONS_2,
  ...CHEMISTRY_EXPLANATIONS_3,
  ...CHEMISTRY_EXPLANATIONS_4,
};
