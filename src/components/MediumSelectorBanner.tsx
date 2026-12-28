import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, BookOpen, Sparkles } from 'lucide-react';
import { StudyMedium } from '../utils/mediumStorage';
import { useStudyMedium } from '../context/MediumContext';

interface MediumSelectorBannerProps {
  currentMedium: StudyMedium;
  onSelect: (medium: StudyMedium) => void;
}

export const MediumSelectorBanner: React.FC<MediumSelectorBannerProps> = ({
  currentMedium,
  onSelect,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="mb-5 rounded-3xl border-2 border-b-[5px] border-emerald-400/70 dark:border-emerald-700/70 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950/35 dark:via-[#141620] dark:to-sky-950/25 p-4 sm:p-5 shadow-lg"
      role="region"
      aria-label="Choose Your Study Medium"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Welcome! Choose Your Study Medium</span>
          </div>
          <h2 className="text-base sm:text-lg font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Select English or Hindi Medium for Questions & Study Content
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            App navigation & headlines stay in English. You can switch your medium anytime from the top bar.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:min-w-[320px]">
          <button
            type="button"
            onClick={() => onSelect('en')}
            className={`group relative flex flex-col items-start gap-1 p-3 rounded-2xl border-2 border-b-[4px] text-left transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
              currentMedium === 'en'
                ? 'border-emerald-500 border-b-emerald-600 bg-emerald-500/10 dark:bg-emerald-500/15'
                : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#191B26] hover:border-emerald-400'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-50">
                English Medium
              </span>
              {currentMedium === 'en' && (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              )}
            </div>
            <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              All Q&amp;A &amp; NCERT in English
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelect('hi')}
            className={`group relative flex flex-col items-start gap-1 p-3 rounded-2xl border-2 border-b-[4px] text-left transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
              currentMedium === 'hi'
                ? 'border-sky-500 border-b-sky-600 bg-sky-500/10 dark:bg-sky-500/15'
                : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#191B26] hover:border-sky-400'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-1">
                <span>Hindi Medium</span>
                <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              </span>
              {currentMedium === 'hi' && (
                <Check className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              )}
            </div>
            <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              प्रश्न व उत्तर हिंदी में (Q&amp;A in हिंदी)
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const MediumSelectorBannerSlot: React.FC<{ isSignedIn: boolean }> = ({ isSignedIn }) => {
  const { medium, mediumConfirmed, selectMedium } = useStudyMedium();
  return (
    <AnimatePresence>
      {isSignedIn && !mediumConfirmed && (
        <MediumSelectorBanner currentMedium={medium} onSelect={selectMedium} />
      )}
    </AnimatePresence>
  );
};
