import { SubjectId } from '../types/ncert';

const ONBOARDING_STORAGE_KEY = 'know-your-ncert-neet-profile-v1';

export interface NeetGoalProfile {
  targetYear: 2026 | 2027 | 2028;
  targetScore: 600 | 650 | 680 | 700;
  prioritySubject: SubjectId;
  completed: boolean;
  dismissed?: boolean;
  updatedAtIso: string;
}

export const DEFAULT_NEET_PROFILE: NeetGoalProfile = {
  targetYear: 2026,
  targetScore: 650,
  prioritySubject: 'zoology',
  completed: false,
  dismissed: false,
  updatedAtIso: '',
};

export function loadNeetGoalProfile(): NeetGoalProfile {
  try {
    const raw = localStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return DEFAULT_NEET_PROFILE;
    const parsed = JSON.parse(raw) as Partial<NeetGoalProfile>;
    return {
      targetYear:
        parsed.targetYear === 2026 || parsed.targetYear === 2027 || parsed.targetYear === 2028
          ? parsed.targetYear
          : 2026,
      targetScore:
        parsed.targetScore === 600 ||
        parsed.targetScore === 650 ||
        parsed.targetScore === 680 ||
        parsed.targetScore === 700
          ? parsed.targetScore
          : 650,
      prioritySubject:
        parsed.prioritySubject === 'zoology' ||
        parsed.prioritySubject === 'botany' ||
        parsed.prioritySubject === 'chemistry' ||
        parsed.prioritySubject === 'physics'
          ? parsed.prioritySubject
          : 'zoology',
      completed: Boolean(parsed.completed),
      dismissed: Boolean(parsed.dismissed),
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : '',
    };
  } catch {
    return DEFAULT_NEET_PROFILE;
  }
}

export function saveNeetGoalProfile(profile: NeetGoalProfile): void {
  try {
    localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}
