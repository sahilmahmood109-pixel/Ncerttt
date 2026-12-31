import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  StudyMedium,
  loadStudyMedium,
  saveStudyMedium,
} from '../utils/mediumStorage';
import {
  loadAllHindiQuestionPacks,
  loadDetailedBioExplanations,
  loadHindiCruxPack,
  loadHindiPageWisePack,
  loadHindiRevisionPack,
  translateMissingQuestionsOnDemand,
} from '../utils/hindiContent';
import { postApiJson } from '../utils/apiUrl';
import type { Question } from '../types/ncert';

interface MediumContextValue {
  medium: StudyMedium;
  isHindi: boolean;
  mediumConfirmed: boolean;
  hindiLoading: boolean;
  hindiPackVersion: number;
  selectMedium: (next: StudyMedium) => void;
  toggleMedium: () => void;
  requestOnDemandHindiQuestions: (questions: Question[]) => void;
}

const MediumContext = createContext<MediumContextValue>({
  medium: 'en',
  isHindi: false,
  mediumConfirmed: true,
  hindiLoading: false,
  hindiPackVersion: 0,
  selectMedium: () => {},
  toggleMedium: () => {},
  requestOnDemandHindiQuestions: () => {},
});

export const MediumProvider: React.FC<{
  userUid: string | null;
  children: React.ReactNode;
}> = ({ userUid, children }) => {
  const [pref, setPref] = useState(() => loadStudyMedium(userUid));
  const [hindiLoading, setHindiLoading] = useState(false);
  const [hindiPackVersion, setHindiPackVersion] = useState(0);

  // Reload preference whenever the signed-in user changes
  useEffect(() => {
    if (!userUid) {
      // Preserve saved guest preference (defaulting to English) while keeping confirmed true so post-login banner stays hidden
      const guestPref = loadStudyMedium(null);
      setPref({ ...guestPref, confirmed: true });
      return;
    }
    setPref(loadStudyMedium(userUid));
  }, [userUid]);

  // Preload detailed option-by-option English Biology explanations in the background
  useEffect(() => {
    let cancelled = false;
    void loadDetailedBioExplanations('en').then((data) => {
      if (!cancelled && data) {
        setHindiPackVersion((v) => v + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lazy-load Hindi content packs whenever Hindi medium is active
  useEffect(() => {
    if (pref.medium !== 'hi') return;
    let cancelled = false;
    setHindiLoading(true);
    Promise.all([
      loadAllHindiQuestionPacks(),
      loadHindiCruxPack(),
      loadHindiPageWisePack(),
      loadHindiRevisionPack(),
      loadDetailedBioExplanations('hi'),
    ])
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setHindiLoading(false);
          setHindiPackVersion((v) => v + 1);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [pref.medium]);

  const selectMedium = useCallback(
    (next: StudyMedium) => {
      const saved = saveStudyMedium(next, userUid, true);
      setPref(saved);
    },
    [userUid]
  );

  const toggleMedium = useCallback(() => {
    const next: StudyMedium = pref.medium === 'hi' ? 'en' : 'hi';
    const saved = saveStudyMedium(next, userUid, true);
    setPref(saved);
  }, [pref.medium, userUid]);

  const requestOnDemandHindiQuestions = useCallback(
    (questions: Question[]) => {
      if (pref.medium !== 'hi' || questions.length === 0) return;
      void translateMissingQuestionsOnDemand(questions, async (path, body) => {
        const res = await postApiJson<{ translated?: any[] }>(path, body);
        return res.ok && res.data ? res.data : {};
      }).then((updated) => {
        if (updated) {
          setHindiPackVersion((v) => v + 1);
        }
      });
    },
    [pref.medium]
  );

  return (
    <MediumContext.Provider
      value={{
        medium: pref.medium,
        isHindi: pref.medium === 'hi',
        mediumConfirmed: pref.confirmed,
        hindiLoading,
        hindiPackVersion,
        selectMedium,
        toggleMedium,
        requestOnDemandHindiQuestions,
      }}
    >
      {children}
    </MediumContext.Provider>
  );
};

export function useStudyMedium(): MediumContextValue {
  return useContext(MediumContext);
}
