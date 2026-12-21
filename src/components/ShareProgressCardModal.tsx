import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, Flame, Share, Trophy, X } from 'lucide-react';
import { NeetGoalProfile } from '../utils/onboardingStorage';

interface ShareProgressCardModalProps {
  isOpen: boolean;
  studentName: string;
  streak: number;
  todayAttempted: number;
  dailyGoal: number;
  totalAttempted: number;
  totalQuestions: number;
  accuracy: number;
  projectedScore: number;
  profile: NeetGoalProfile;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const ShareProgressCardModal: React.FC<ShareProgressCardModalProps> = ({
  isOpen,
  studentName,
  streak,
  todayAttempted,
  dailyGoal,
  totalAttempted,
  totalQuestions,
  accuracy,
  projectedScore,
  profile,
  onClose,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);

  const hasEnoughForEstimate = totalAttempted >= 30;
  const estimateText = hasEnoughForEstimate ? `${projectedScore}/720` : 'Aur practice karein';

  const shareSummaryText = [
    `Know Your NCERT · NEET ${profile.targetYear} Progress`,
    `Streak: ${streak} day${streak === 1 ? '' : 's'} | Today: ${todayAttempted}/${dailyGoal} Qs`,
    `Accuracy: ${accuracy}% | Solved: ${totalAttempted}/${totalQuestions} NCERT Qs`,
    `NEET Score Estimate: ${estimateText} (Target: ${profile.targetScore}+)`,
  ].join('\n');

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareSummaryText);
      setCopied(true);
      onNotify('Progress summary copied for WhatsApp / Telegram!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Could not copy text automatically.');
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    const w = 1080;
    const h = 1080;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#09090B');
    bg.addColorStop(0.55, '#111115');
    bg.addColorStop(1, '#0B1713');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial emerald glow top-right
    const glow = ctx.createRadialGradient(w - 180, 180, 40, w - 180, 180, 460);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Card border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(56, 56, w - 112, h - 112, 36);
    ctx.stroke();

    // Header badge
    ctx.fillStyle = '#10B981';
    ctx.font = '600 26px "IBM Plex Mono", monospace';
    ctx.fillText(`KNOW YOUR NCERT · NEET ${profile.targetYear}`, 110, 155);

    ctx.fillStyle = '#FAFAFA';
    ctx.font = '700 58px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(studentName || 'NEET Aspirant', 110, 232);

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '400 28px "DM Sans", sans-serif';
    ctx.fillText(
      `Daily Target: ${todayAttempted}/${dailyGoal} Qs · Goal Score: ${profile.targetScore}+ / 720`,
      110,
      284
    );

    // 4 Stat Tiles (2x2)
    const stats = [
      { label: 'STUDY STREAK', value: `${streak}d`, accent: '#F59E0B', compact: false },
      { label: 'ACCURACY', value: `${accuracy}%`, accent: '#10B981', compact: false },
      { label: 'NCERT SOLVED', value: `${totalAttempted}`, accent: '#38BDF8', compact: false },
      {
        label: 'NEET ESTIMATE',
        value: hasEnoughForEstimate ? `${projectedScore}/720` : 'Aur practice karein',
        accent: '#F43F5E',
        compact: !hasEnoughForEstimate,
      },
    ];

    stats.forEach((st, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 110 + col * 445;
      const y = 365 + row * 235;
      const tileW = 415;
      const tileH = 205;

      ctx.fillStyle = 'rgba(24, 24, 29, 0.92)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, tileW, tileH, 24);
      ctx.fill();
      ctx.stroke();

      // Accent top bar
      ctx.fillStyle = st.accent;
      ctx.beginPath();
      ctx.roundRect(x + 28, y + 28, 44, 6, 3);
      ctx.fill();

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '600 22px "IBM Plex Mono", monospace';
      ctx.fillText(st.label, x + 28, y + 74);

      ctx.fillStyle = '#FAFAFA';
      ctx.font = st.compact
        ? '600 28px "DM Sans", sans-serif'
        : '700 62px "IBM Plex Mono", monospace';
      ctx.fillText(st.value, x + 28, st.compact ? y + 146 : y + 158);
    });

    // Footer bar
    ctx.fillStyle = '#71717A';
    ctx.font = '500 24px "DM Sans", sans-serif';
    ctx.fillText('Zoology · Botany · Chemistry · Physics', 110, h - 125);

    ctx.fillStyle = '#10B981';
    ctx.font = '600 24px "IBM Plex Mono", monospace';
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    ctx.fillText(dateStr, w - 280, h - 125);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `know-your-ncert-streak-${streak}d.png`;
    a.click();
    onNotify('Progress card PNG downloaded!');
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
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share className="w-4 h-4 text-emerald-500" />
                <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                  Share Your NEET Progress Card
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close share card"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Card Preview */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-b-[4px] border-zinc-800 border-b-zinc-950 bg-gradient-to-br from-[#0B0B0F] via-[#111216] to-[#0B1713] p-5 text-zinc-100 space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
                <span>KNOW YOUR NCERT · NEET {profile.targetYear}</span>
                <span className="inline-flex items-center gap-1 text-amber-400">
                  <Flame className="w-3.5 h-3.5" />
                  {streak}d streak
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {studentName || 'NEET Aspirant'}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Today {todayAttempted}/{dailyGoal} Qs · Target {profile.targetScore}+ / 720
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Accuracy
                  </p>
                  <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-emerald-400">
                    {accuracy}%
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Solved
                  </p>
                  <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-sky-400">
                    {totalAttempted}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.08] col-span-2 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      NEET Score Estimate
                    </p>
                    {hasEnoughForEstimate ? (
                      <p className="mt-0.5 text-xl font-semibold font-mono tabular-nums text-white">
                        {projectedScore} <span className="text-xs text-zinc-400">/ 720</span>{' '}
                        <span className="text-[11px] font-sans font-normal text-zinc-400">
                          (estimate)
                        </span>
                      </p>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-amber-300">
                        Aur practice karein{' '}
                        <span className="text-xs font-mono font-normal text-zinc-400">
                          ({totalAttempted}/30 Qs)
                        </span>
                      </p>
                    )}
                  </div>
                  <Trophy className="w-6 h-6 text-amber-400/90" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="py-2.5 px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white text-xs font-extrabold active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </button>
              <button
                type="button"
                onClick={handleCopyText}
                className="py-2.5 px-3.5 rounded-xl border-2 border-b-[4px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#1A1C26] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#222532] text-xs font-extrabold active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
