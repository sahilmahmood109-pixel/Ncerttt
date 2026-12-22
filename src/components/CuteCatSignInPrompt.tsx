import React from 'react';
import { LogIn } from 'lucide-react';

interface CuteCatSignInPromptProps {
  subtitle?: string;
  compact?: boolean;
  onSignInClick?: () => void;
}

export function openSignInModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('kyn:open-auth-modal'));
  }
}

export const CuteCatSignInPrompt: React.FC<CuteCatSignInPromptProps> = ({
  subtitle = 'AI Doubt, Mistake Analysis aur Voice ke liye sign in karein.',
  compact = false,
  onSignInClick,
}) => {
  const handleClick = () => {
    if (onSignInClick) {
      onSignInClick();
    } else {
      openSignInModal();
    }
  };

  return (
    <div
      className={`rounded-2xl border-2 border-emerald-200/80 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/60 dark:from-emerald-950/35 dark:via-[#15161F] dark:to-amber-950/20 text-center flex flex-col items-center justify-center ${
        compact ? 'px-4 py-4 gap-2.5' : 'px-6 py-6 gap-3.5'
      }`}
    >
      <style>{`
        @keyframes kynCatBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes kynCatBlink {
          0%, 44%, 48%, 100% { transform: scaleY(1); }
          46% { transform: scaleY(0.1); }
        }
        @keyframes kynCatWave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-14deg); }
          50% { transform: rotate(8deg); }
          75% { transform: rotate(-10deg); }
        }
        @keyframes kynHeartFloat {
          0%, 100% { transform: translateY(0px) scale(0.92); opacity: 0.75; }
          50% { transform: translateY(-4px) scale(1.08); opacity: 1; }
        }
        .kyn-cat-bob { animation: kynCatBob 2.6s ease-in-out infinite; }
        .kyn-cat-eye { transform-box: fill-box; transform-origin: center; animation: kynCatBlink 4.2s ease-in-out infinite; }
        .kyn-cat-paw { transform-box: fill-box; transform-origin: 20% 80%; animation: kynCatWave 2.2s ease-in-out infinite; }
        .kyn-cat-heart { transform-box: fill-box; transform-origin: center; animation: kynHeartFloat 2s ease-in-out infinite; }
      `}</style>

      <svg
        viewBox="0 0 120 104"
        className={`${compact ? 'w-20 h-[70px]' : 'w-24 h-[84px]'} kyn-cat-bob select-none`}
        aria-hidden="true"
      >
        {/* Floating little heart */}
        <path
          d="M96 22 C96 18, 102 18, 102 22 C102 18, 108 18, 108 22 C108 27, 102 31, 102 31 C102 31, 96 27, 96 22 Z"
          fill="#FB7185"
          className="kyn-cat-heart"
        />

        {/* Tail */}
        <path
          d="M84 82 Q106 78 104 60 Q103 52 96 54"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Body */}
        <ellipse cx="58" cy="76" rx="26" ry="20" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
        <ellipse cx="58" cy="79" rx="14" ry="12" fill="#FEF3C7" />

        {/* Left & Right Ears */}
        <path d="M32 42 L26 16 L48 30 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M33 37 L30 22 L43 31 Z" fill="#FDA4AF" />
        <path d="M84 42 L90 16 L68 30 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M83 37 L86 22 L73 31 Z" fill="#FDA4AF" />

        {/* Head */}
        <ellipse cx="58" cy="48" rx="28" ry="23" fill="#FCD34D" stroke="#D97706" strokeWidth="2.5" />

        {/* Forehead stripes */}
        <path d="M58 26 L58 33 M51 28 L53 33 M65 28 L63 33" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />

        {/* Eyes (blinking) */}
        <g className="kyn-cat-eye">
          <circle cx="46" cy="47" r="4.2" fill="#18181B" />
          <circle cx="44.8" cy="45.6" r="1.4" fill="#FFFFFF" />
          <circle cx="70" cy="47" r="4.2" fill="#18181B" />
          <circle cx="68.8" cy="45.6" r="1.4" fill="#FFFFFF" />
        </g>

        {/* Blush cheeks */}
        <ellipse cx="38" cy="54" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.85" />
        <ellipse cx="78" cy="54" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.85" />

        {/* Nose & smile */}
        <polygon points="55,52 61,52 58,56" fill="#FB7185" />
        <path
          d="M52 58 Q55 62 58 57 Q61 62 64 58"
          fill="none"
          stroke="#78350F"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <path d="M23 48 L34 50 M22 55 L34 54" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M93 48 L82 50 M94 55 L82 54" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />

        {/* Waving Paw */}
        <g className="kyn-cat-paw">
          <ellipse cx="87" cy="65" rx="7.5" ry="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2.4" />
          <circle cx="87" cy="63" r="2.2" fill="#FDA4AF" />
        </g>
      </svg>

      <div className="space-y-1 max-w-xs">
        <p className={`${compact ? 'text-sm' : 'text-base'} font-black tracking-tight text-zinc-900 dark:text-zinc-50`}>
          Login karlo cutie
        </p>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className="px-4 py-2 rounded-xl border-2 border-b-[3px] border-emerald-600 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
      >
        <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>Sign In / Continue with Google</span>
      </button>
    </div>
  );
};
