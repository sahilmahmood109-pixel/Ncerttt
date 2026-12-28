export type StudyMedium = 'en' | 'hi';

export interface StudyMediumPreference {
  medium: StudyMedium;
  confirmed: boolean;
  updatedAtIso?: string;
}

const STORAGE_PREFIX = 'know-your-ncert-study-medium-v1';

function getStorageKey(uid?: string | null): string {
  return uid ? `${STORAGE_PREFIX}-${uid}` : `${STORAGE_PREFIX}-guest`;
}

export function loadStudyMedium(uid?: string | null): StudyMediumPreference {
  if (typeof window === 'undefined') {
    return { medium: 'en', confirmed: false };
  }
  try {
    const raw = window.localStorage.getItem(getStorageKey(uid));
    if (!raw) {
      return { medium: 'en', confirmed: false };
    }
    const parsed = JSON.parse(raw) as Partial<StudyMediumPreference>;
    return {
      medium: parsed.medium === 'hi' ? 'hi' : 'en',
      confirmed: Boolean(parsed.confirmed),
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : undefined,
    };
  } catch {
    return { medium: 'en', confirmed: false };
  }
}

export function saveStudyMedium(
  medium: StudyMedium,
  uid?: string | null,
  confirmed = true
): StudyMediumPreference {
  const next: StudyMediumPreference = {
    medium,
    confirmed,
    updatedAtIso: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(getStorageKey(uid), JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}
