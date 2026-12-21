import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Target, X } from 'lucide-react';
import { SUBJECT_ACCENTS, SUBJECT_LABELS, SubjectId } from '../types/ncert';
import { NeetGoalProfile } from '../utils/onboardingStorage';

interface OnboardingGoalModalProps {
  isOpen: boolean;
  initialProfile: NeetGoalProfile;
  currentDailyGoal: number;
  onSave: (profile: NeetGoalProfile, dailyGoal: number) => void;
  onDismiss: () => void;
}

const TARGET_YEARS: (2026 | 2027 | 2028)[] = [2026, 2027, 2028];
const TARGET_SCORES: (600 | 650 | 680 | 700)[] = [600, 650, 680, 700];
const DAILY_GOALS = [30, 50, 100, 150];
const SUBJECTS: SubjectId[] = ['zoology', 'botany', 'chemistry', 'physics'];

export const OnboardingGoalModal: React.FC<OnboardingGoalModalProps> = ({
  isOpen,
  initialProfile,
  currentDailyGoal,
  onSave,
  onDismiss,
}) => {
  const [targetYear, setTargetYear] = useState<2026 | 2027 | 2028>(
    initialProfile.targetYear
  );
  const [targetScore, setTargetScore] = useState<600 | 650 | 680 | 700>(
    initialProfile.targetScore
  );
  const [dailyGoal, setDailyGoal] = useState<number>(
    DAILY_GOALS.includes(currentDailyGoal) ? currentDailyGoal : 50
  );
  const [prioritySubject, setPrioritySubject] = useState<SubjectId>(
    initialProfile.prioritySubject
  );

  const handleConfirm = () => {
    onSave(
      {
        targetYear,
        targetScore,
        prioritySubject,
        completed: true,
        dismissed: false,
        updatedAtIso: new Date().toISOString(),
      },
      dailyGoal
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={onDismiss}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                  <Target className="w-3.5 h-3.5" />
                  <span>20-Second NEET Setup</span>
                </div>
                <h2 className="text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                  Personalize Your Daily NCERT Plan
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Set your target score and daily question goal. Your dashboard ring and rank predictor will adapt automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close setup"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Target NEET Year */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Target NEET Exam
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {TARGET_YEARS.map((yr) => {
                    const active = targetYear === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setTargetYear(yr)}
                        className={`py-2.5 px-3 rounded-xl border-2 border-b-[3px] text-xs font-extrabold font-mono active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                          active
                            ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50/70 dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        NEET {yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Score */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Target Score (out of 720)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TARGET_SCORES.map((sc) => {
                    const active = targetScore === sc;
                    return (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setTargetScore(sc)}
                        className={`py-2.5 px-2 rounded-xl border-2 border-b-[3px] text-xs font-extrabold font-mono active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                          active
                            ? 'border-emerald-500 border-b-emerald-600 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50/70 dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {sc === 700 ? '700+' : sc}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Daily Question Target */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Daily NCERT Question Goal
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {DAILY_GOALS.map((g) => {
                    const active = dailyGoal === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setDailyGoal(g)}
                        className={`py-2.5 px-2 rounded-xl border-2 border-b-[3px] text-xs font-extrabold font-mono active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer ${
                          active
                            ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50/70 dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {g} / day
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Priority Subject */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Focus Subject Right Now
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SUBJECTS.map((subj) => {
                    const active = prioritySubject === subj;
                    const accent = SUBJECT_ACCENTS[subj];
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => setPrioritySubject(subj)}
                        className={`py-2.5 px-3 rounded-xl border-2 border-b-[3px] text-xs font-extrabold active:translate-y-[1px] active:border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          active
                            ? `${accent.border} ${accent.softBg} ${accent.text}`
                            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50/70 dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                        <span>{SUBJECT_LABELS[subj]}</span>
                        {active && <Check className="w-3 h-3 ml-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/90 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onDismiss}
                className="px-3.5 py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white text-xs font-extrabold active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Lock In My Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
