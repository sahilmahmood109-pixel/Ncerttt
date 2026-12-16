import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import {
  ensureBioLabIntroMusicPlaying,
  isBioIntroMusicMuted,
  setBioIntroMusicMuted,
  stopBioLabIntroMusic,
} from '../utils/bioLabAudio';

interface BioLabIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'entering' | 'focusing' | 'magnifying' | 'ready';

const PHASE_LABELS: Record<IntroPhase, string> = {
  entering: 'Entering Biology Microscopy Lab',
  focusing: 'Aligning Stained NCERT Specimen Slide',
  magnifying: 'Focusing 100x Oil-Immersion Objective Lens',
  ready: 'Bench Ready · 250 NCERT Class XI & XII Visuals Loaded',
};

const FLOATING_MOTIFS = [
  { text: "DNA 5'→3'", x: 472, y: 215, delay: 1.95, dx: -44 },
  { text: 'Class XI · 164', x: 545, y: 205, delay: 2.12, dx: 42 },
  { text: 'Class XII · 86', x: 510, y: 194, delay: 2.28, dx: 4 },
  { text: 'Tap to Reveal', x: 462, y: 184, delay: 2.42, dx: -52 },
];

const HELIX_RUNGS = [0, 1, 2, 3, 4, 5, 6];

export const BioLabIntro: React.FC<BioLabIntroProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>('entering');
  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState<boolean>(() => isBioIntroMusicMuted());
  const completedRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopBioLabIntroMusic();
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    ensureBioLabIntroMusicPlaying();

    if (shouldReduceMotion) {
      setPhase('ready');
      const t1 = window.setTimeout(() => setExiting(true), 900);
      const t2 = window.setTimeout(finishOnce, 1200);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        if (skipTimerRef.current !== null) {
          window.clearTimeout(skipTimerRef.current);
          skipTimerRef.current = null;
        }
        stopBioLabIntroMusic();
      };
    }

    const tFocus = window.setTimeout(() => setPhase('focusing'), 1100);
    const tMagnify = window.setTimeout(() => setPhase('magnifying'), 2100);
    const tReady = window.setTimeout(() => setPhase('ready'), 3200);
    const tExit = window.setTimeout(() => setExiting(true), 4150);
    const tDone = window.setTimeout(finishOnce, 4580);

    return () => {
      window.clearTimeout(tFocus);
      window.clearTimeout(tMagnify);
      window.clearTimeout(tReady);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
        skipTimerRef.current = null;
      }
      stopBioLabIntroMusic();
    };
  }, [finishOnce, shouldReduceMotion]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setBioIntroMusicMuted(next);
    if (!next) {
      ensureBioLabIntroMusicPlaying();
    }
  };

  const handleSkip = useCallback(() => {
    if (exiting || completedRef.current) return;
    stopBioLabIntroMusic();
    setExiting(true);
    skipTimerRef.current = window.setTimeout(finishOnce, 220);
  }, [exiting, finishOnce]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSkip]);

  const lensFocused = phase === 'magnifying' || phase === 'ready';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Bio Lab Animated Intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.03 : 1 }}
      transition={{ duration: exiting ? 0.36 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#061216] text-slate-100 select-none"
    >
      {/* Ambient microscopy lab illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 74% 54% at 54% 46%, rgba(16, 185, 129, 0.16), rgba(6, 182, 212, 0.08) 46%, rgba(6, 18, 22, 0.96) 82%)',
        }}
      />

      {/* Top minimal bar with Audio Mute Toggle & Skip Intro button */}
      <div className="relative z-20 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-6 gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400">
          <span className="font-mono text-emerald-400 tracking-wide">Know Your NCERT</span>
          <span aria-hidden="true">·</span>
          <span>Biology Practical</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute intro music' : 'Mute intro music'}
            className="h-10 px-3 rounded-lg border border-slate-700/80 bg-slate-900/75 hover:bg-slate-800 text-xs font-medium text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {muted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Music On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="h-10 px-4 rounded-lg border border-slate-700/80 bg-slate-900/75 hover:bg-slate-800 text-xs font-medium text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>Skip Intro</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center Full-Stage Animated Biology Microscopy Laboratory Scene */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-6 min-h-0">
        <svg
          viewBox="0 0 960 540"
          className="w-full max-w-[960px] max-h-[68vh] h-auto overflow-visible"
          role="img"
          aria-label="Biologist in a microscopy laboratory focusing a compound microscope to inspect a living cell and DNA double helix"
        >
          <defs>
            <linearGradient id="bl-lamp-cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="bl-bench-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A3038" />
              <stop offset="100%" stopColor="#0E1D23" />
            </linearGradient>

            <linearGradient id="bl-lab-coat" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id="bl-scope-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="55%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            <linearGradient id="bl-beam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.08" />
            </linearGradient>

            <radialGradient id="bl-lens-field" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0B2E2B" />
              <stop offset="72%" stopColor="#061D1E" />
              <stop offset="100%" stopColor="#031114" />
            </radialGradient>

            <clipPath id="bl-eyepiece-clip">
              <circle cx="744" cy="242" r="106" />
            </clipPath>

            <filter id="bl-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. LAB BACK WALL & SUBTLE ARCHITECTURAL GRID */}
          <g opacity="0.24">
            <rect x="40" y="34" width="880" height="390" rx="18" fill="#081A20" stroke="#164E63" strokeWidth="1.5" />
            {[110, 190, 270, 350].map((y) => (
              <line key={y} x1="40" y1={y} x2="920" y2={y} stroke="#164E63" strokeWidth="0.7" strokeDasharray="4 8" />
            ))}
            {[180, 340, 500, 660, 820].map((x) => (
              <line key={x} x1={x} y1="34" x2={x} y2="424" stroke="#164E63" strokeWidth="0.7" strokeDasharray="4 8" />
            ))}
          </g>

          {/* Ambient botanical leaf & cell schematic on back glass panel */}
          <g opacity="0.16" stroke="#34D399" strokeWidth="1.5" fill="none">
            <path d="M 118 168 C 118 118 162 94 202 102 C 194 148 166 178 118 168 Z" />
            <path d="M 118 168 Q 158 136 196 106" />
            <line x1="142" y1="150" x2="146" y2="128" />
            <line x1="162" y1="136" x2="178" y2="136" />
            <text x="118" y="188" fill="#34D399" stroke="none" fontSize="10" fontFamily="monospace">
              STOMATA · LEAF T.S.
            </text>
          </g>

          {/* Overhead Lab Light Fixture & Soft Volumetric Cone */}
          <g>
            <polygon points="390,44 585,44 685,425 290,425" fill="url(#bl-lamp-cone)" />
            <rect x="386" y="34" width="204" height="10" rx="5" fill="#1E293B" stroke="#334155" strokeWidth="1.2" />
            <rect x="404" y="42" width="168" height="3.5" rx="2" fill="#6EE7B7" opacity="0.88" />
          </g>

          {/* 2. LABORATORY WORKBENCH COUNTERTOP */}
          <g>
            <rect x="30" y="422" width="900" height="18" rx="6" fill="url(#bl-bench-top)" stroke="#2A4A54" strokeWidth="1.5" />
            <rect x="46" y="440" width="868" height="72" rx="4" fill="#071318" stroke="#16323C" strokeWidth="1.2" />
            <rect x="76" y="454" width="220" height="44" rx="4" fill="#0B1C22" stroke="#16323C" strokeWidth="1" />
            <rect x="166" y="472" width="40" height="6" rx="3" fill="#2A4A54" />
            <rect x="370" y="454" width="220" height="44" rx="4" fill="#0B1C22" stroke="#16323C" strokeWidth="1" />
            <rect x="460" y="472" width="40" height="6" rx="3" fill="#2A4A54" />
            <rect x="664" y="454" width="220" height="44" rx="4" fill="#0B1C22" stroke="#16323C" strokeWidth="1" />
            <rect x="754" y="472" width="40" height="6" rx="3" fill="#2A4A54" />
          </g>

          {/* 3. LEFT BENCH: PETRI DISHES & STAINED SPECIMEN SLIDES */}
          <g transform="translate(82, 354)">
            {/* Specimen Slide Tray */}
            <rect x="0" y="54" width="128" height="14" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1.2" />
            {/* Angled stained glass slides */}
            {[
              { x: 12, stain: '#10B981' },
              { x: 42, stain: '#38BDF8' },
              { x: 72, stain: '#F43F5E' },
              { x: 102, stain: '#F59E0B' },
            ].map((s, idx) => (
              <g key={idx} transform={`translate(${s.x}, 24)`}>
                <rect x="0" y="0" width="16" height="32" rx="2" fill="#E0F2FE" fillOpacity="0.16" stroke="#7DD3FC" strokeWidth="1.2" />
                <circle cx="8" cy="16" r="4.2" fill={s.stain} opacity="0.82" />
              </g>
            ))}

            {/* Petri dish with agar colonies */}
            <g transform="translate(10, -14)">
              <ellipse cx="48" cy="22" rx="38" ry="11" fill="#0F2E2E" stroke="#5EEAD4" strokeOpacity="0.7" strokeWidth="1.4" />
              <ellipse cx="48" cy="18" rx="34" ry="8" fill="#10B981" fillOpacity="0.24" />
              <circle cx="34" cy="18" r="2.6" fill="#6EE7B7" />
              <circle cx="46" cy="16" r="3.4" fill="#34D399" />
              <circle cx="58" cy="20" r="2.2" fill="#A7F3D0" />
              <circle cx="66" cy="17" r="1.8" fill="#38BDF8" />
            </g>
          </g>

          {/* 4. ANIMATED BIOLOGIST WALKING IN & FOCUSING COMPOUND MICROSCOPE */}
          <motion.g
            initial={{ x: -190, opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              y: phase === 'entering' ? [0, -5, 0, -4, 0] : 0,
            }}
            transition={{
              x: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.45 },
              y: { duration: 1.0, ease: 'easeInOut' },
            }}
          >
            <ellipse cx="322" cy="424" rx="54" ry="7" fill="#020617" opacity="0.5" />
            <rect x="298" y="388" width="18" height="36" rx="6" fill="#1E293B" />
            <rect x="326" y="388" width="18" height="36" rx="6" fill="#1E293B" />

            <motion.g
              animate={{
                rotate: phase === 'focusing' ? 7 : phase === 'magnifying' ? 5 : phase === 'ready' ? 2 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '322px 350px' }}
            >
              {/* Back left arm resting near bench */}
              <path
                d="M 284 268 Q 258 308 272 346 L 290 344 Q 282 312 298 282 Z"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              <ellipse cx="282" cy="348" rx="10" ry="8" fill="#10B981" />

              {/* Lab Coat Body */}
              <path
                d="M 280 248 Q 322 238 364 248 L 376 394 Q 322 402 268 394 Z"
                fill="url(#bl-lab-coat)"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              <polygon points="306,245 338,245 322,292" fill="#0F172A" />
              <polygon points="319,252 325,252 327,282 322,290 317,282" fill="#06B6D4" />
              <path d="M 306 245 L 296 276 L 322 292" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <path d="M 338 245 L 348 276 L 322 292" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <line x1="322" y1="292" x2="322" y2="396" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="328" cy="316" r="2.3" fill="#64748B" />
              <circle cx="328" cy="344" r="2.3" fill="#64748B" />
              <rect x="336" y="302" width="24" height="19" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.1" />
              <line x1="344" y1="295" x2="344" y2="305" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="351" y1="297" x2="351" y2="305" stroke="#06B6D4" strokeWidth="2.2" strokeLinecap="round" />

              {/* Head & Neck */}
              <rect x="313" y="228" width="18" height="20" rx="6" fill="#F3C6A5" />
              <motion.g
                animate={{
                  rotate: phase === 'focusing' ? 11 : phase === 'magnifying' ? 8 : phase === 'ready' ? -2 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '322px 232px' }}
              >
                <ellipse cx="323" cy="202" rx="28" ry="31" fill="#F5CBA7" />
                <ellipse cx="295" cy="204" rx="5.5" ry="8" fill="#E5B28B" />
                <path
                  d="M 294 196 C 292 168 318 158 342 169 C 354 175 354 192 349 196 C 344 182 328 178 310 182 C 302 184 298 190 294 196 Z"
                  fill="#1E293B"
                />
                {/* Protective Lab Glasses */}
                <rect x="303" y="191" width="46" height="18" rx="6" fill="#0F172A" stroke="#34D399" strokeWidth="1.8" />
                <rect x="307" y="194" width="17" height="12" rx="4" fill="#34D399" fillOpacity="0.24" />
                <rect x="328" y="194" width="17" height="12" rx="4" fill="#34D399" fillOpacity="0.24" />
                <line x1="310" y1="196" x2="316" y2="203" stroke="#ECFDF5" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                <line x1="331" y1="196" x2="337" y2="203" stroke="#ECFDF5" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                <circle cx="318" cy="200" r="2.4" fill="#0F172A" />
                <circle cx="339" cy="200" r="2.4" fill="#0F172A" />
                <path
                  d={phase === 'ready' ? 'M 317 217 Q 326 225 335 217' : 'M 319 218 Q 326 221 333 218'}
                  fill="none"
                  stroke="#9A5B3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Right Arm reaching to turn the microscope focus knob */}
              <motion.g
                initial={{ rotate: 14 }}
                animate={{
                  rotate:
                    phase === 'entering'
                      ? 14
                      : phase === 'focusing'
                      ? -6
                      : phase === 'magnifying'
                      ? -10
                      : -4,
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '354px 264px' }}
              >
                <path
                  d="M 350 256 L 444 306 L 434 324 L 344 276 Z"
                  fill="#F1F5F9"
                  stroke="#94A3B8"
                  strokeWidth="1.4"
                />
                <ellipse cx="445" cy="316" rx="11" ry="9" fill="#10B981" />
              </motion.g>
            </motion.g>
          </motion.g>

          {/* 5. HERO COMPOUND LIGHT MICROSCOPE ON BENCH */}
          <g>
            {/* Microscope Heavy Base */}
            <path
              d="M 436 422 L 568 422 Q 574 422 572 414 L 560 400 L 446 400 L 432 414 Q 430 422 436 422 Z"
              fill="#334155"
              stroke="#64748B"
              strokeWidth="1.6"
            />
            {/* Condenser Light Source Glow */}
            <rect x="488" y="392" width="28" height="10" rx="3" fill="#0F172A" stroke="#34D399" strokeWidth="1.3" />
            <motion.polygon
              points="493,392 511,392 522,340 482,340"
              fill="url(#bl-beam)"
              initial={{ opacity: 0.25 }}
              animate={{
                opacity: phase === 'entering' ? 0.28 : phase === 'focusing' ? 0.72 : 0.95,
              }}
              transition={{ duration: 0.6 }}
            />

            {/* Curved Microscope Arm */}
            <path
              d="M 544 402 C 566 360 568 294 532 256 L 516 266 C 544 298 544 352 526 402 Z"
              fill="url(#bl-scope-metal)"
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Mechanical Specimen Stage + Stained Glass Slide */}
            <rect x="454" y="346" width="96" height="8" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.3" />
            {/* Slide Clips + Glowing Slide */}
            <rect x="472" y="341" width="60" height="5" rx="1.5" fill="#CCFBF1" fillOpacity="0.82" stroke="#34D399" strokeWidth="1" />
            <rect x="496" y="340" width="12" height="5" rx="1" fill="#10B981" />

            {/* Coarse & Fine Focus Knobs (Animated rotation during focus!) */}
            <motion.g
              animate={{ rotate: phase === 'focusing' ? 140 : phase === 'magnifying' ? 210 : 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '546px 358px' }}
            >
              <circle cx="546" cy="358" r="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
              <circle cx="546" cy="358" r="7" fill="#34D399" stroke="#0F172A" strokeWidth="1.5" />
              <line x1="546" y1="346" x2="546" y2="352" stroke="#E2E8F0" strokeWidth="1.6" />
            </motion.g>

            {/* Optical Body Tube & Revolving Nosepiece */}
            <g transform="rotate(-16 498 276)">
              {/* Inclined Eyepiece Tube */}
              <rect x="488" y="204" width="20" height="76" rx="4" fill="url(#bl-scope-metal)" stroke="#475569" strokeWidth="1.4" />
              {/* Eyepiece Ocular Cap */}
              <rect x="484" y="194" width="28" height="12" rx="3" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
              {/* Revolving Nosepiece */}
              <ellipse cx="498" cy="284" rx="22" ry="7" fill="#334155" stroke="#94A3B8" strokeWidth="1.4" />
            </g>

            {/* Vertical Objective Lenses */}
            <rect x="494" y="294" width="14" height="34" rx="2" fill="#475569" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="496" y="324" width="10" height="8" rx="1.5" fill="#10B981" />
            <rect x="478" y="290" width="10" height="24" rx="2" fill="#334155" stroke="#94A3B8" strokeWidth="1" transform="rotate(18 483 290)" />
            <rect x="514" y="290" width="10" height="24" rx="2" fill="#334155" stroke="#94A3B8" strokeWidth="1" transform="rotate(-18 519 290)" />

            {/* Light Projection Callout Rays from Objective to Magnified Field View */}
            <motion.polygon
              points="508,334 654,174 654,312"
              fill="#34D399"
              initial={{ opacity: 0 }}
              animate={{ opacity: lensFocused ? 0.1 : phase === 'focusing' ? 0.05 : 0 }}
              transition={{ duration: 0.6 }}
            />
            <motion.line
              x1="508"
              y1="334"
              x2="652"
              y2="178"
              stroke="#34D399"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: lensFocused ? 0.55 : 0 }}
              transition={{ duration: 0.5 }}
            />
            <motion.line
              x1="508"
              y1="334"
              x2="652"
              y2="308"
              stroke="#34D399"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: lensFocused ? 0.55 : 0 }}
              transition={{ duration: 0.5 }}
            />
          </g>

          {/* 6. MAGNIFIED MICROSCOPIC EYEPIECE VIEWPORT (CELL + DNA DOUBLE HELIX) */}
          <motion.g
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{
              scale: lensFocused ? 1 : phase === 'focusing' ? 0.94 : 0.86,
              opacity: phase === 'entering' ? 0.25 : 1,
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '744px 242px' }}
          >
            {/* Outer Eyepiece Rim */}
            <circle cx="744" cy="242" r="114" fill="#0B1F24" stroke="#1E3A40" strokeWidth="2.5" />
            <circle cx="744" cy="242" r="108" fill="url(#bl-lens-field)" stroke="#34D399" strokeOpacity="0.65" strokeWidth="2" />

            {/* Live Specimen Content inside Circular Eyepiece Clip */}
            <g clipPath="url(#bl-eyepiece-clip)">
              {/* Reticle Crosshair & Optical Scale */}
              <g opacity="0.22" stroke="#6EE7B7" strokeWidth="0.9">
                <line x1="636" y1="242" x2="852" y2="242" strokeDasharray="4 4" />
                <line x1="744" y1="134" x2="744" y2="350" strokeDasharray="4 4" />
                <circle cx="744" cy="242" r="70" fill="none" strokeDasharray="3 5" />
              </g>

              {/* Animated Eukaryotic Cell & Nucleus */}
              <motion.g
                animate={{
                  scale: lensFocused ? [1, 1.03, 1] : 0.92,
                  opacity: lensFocused ? 1 : 0.45,
                }}
                transition={{
                  scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.5 },
                }}
                style={{ transformOrigin: '744px 242px' }}
              >
                {/* Cell Membrane */}
                <ellipse
                  cx="744"
                  cy="242"
                  rx="82"
                  ry="68"
                  fill="#10B981"
                  fillOpacity="0.14"
                  stroke="#34D399"
                  strokeWidth="2.2"
                />
                {/* Mitochondrion Organelle (top-left) */}
                <g transform="translate(692, 206) rotate(-25)">
                  <ellipse cx="0" cy="0" rx="18" ry="9" fill="#0EA5E9" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.4" />
                  <path d="M -11 0 Q -6 -5 -2 0 T 6 0 T 11 0" fill="none" stroke="#BAE6FD" strokeWidth="1.2" />
                </g>
                {/* Chloroplast Organelle (bottom-right) */}
                <g transform="translate(794, 276) rotate(20)">
                  <ellipse cx="0" cy="0" rx="16" ry="9" fill="#10B981" fillOpacity="0.4" stroke="#6EE7B7" strokeWidth="1.4" />
                  <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#D1FAE5" strokeWidth="1.2" />
                  <line x1="-6" y1="2" x2="6" y2="2" stroke="#D1FAE5" strokeWidth="1.2" />
                </g>
                {/* Nucleus Envelope */}
                <circle cx="744" cy="242" r="44" fill="#064E3B" fillOpacity="0.45" stroke="#5EEAD4" strokeWidth="1.6" strokeDasharray="6 3" />

                {/* Luminous DNA Double Helix Strands inside Nucleus */}
                <g filter="url(#bl-glow)">
                  <motion.path
                    d="M 722 198 C 766 214 722 242 766 258 C 722 274 756 284 724 290"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: lensFocused ? 1 : 0.35 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M 766 198 C 722 214 766 242 722 258 C 766 274 732 284 764 290"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: lensFocused ? 1 : 0.35 }}
                    transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Base-pair rungs */}
                  {HELIX_RUNGS.map((idx) => {
                    const y = 207 + idx * 12.5;
                    const halfSpan = idx % 2 === 0 ? 15 : 9;
                    return (
                      <motion.line
                        key={idx}
                        x1={744 - halfSpan}
                        y1={y}
                        x2={744 + halfSpan}
                        y2={y}
                        stroke={idx % 2 === 0 ? '#A7F3D0' : '#7DD3FC'}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: lensFocused ? 0.9 : 0 }}
                        transition={{ duration: 0.35, delay: 0.12 + idx * 0.05 }}
                      />
                    );
                  })}
                </g>
              </motion.g>

              {/* Soft lens focus ring sweep */}
              <motion.circle
                cx="744"
                cy="242"
                r="88"
                fill="none"
                stroke="#34D399"
                strokeWidth="2"
                initial={{ scale: 0.72, opacity: 0 }}
                animate={
                  lensFocused
                    ? { scale: [0.82, 1.12, 1.24], opacity: [0.7, 0.25, 0] }
                    : { scale: 0.72, opacity: 0 }
                }
                transition={{ duration: 1.5, repeat: phase === 'magnifying' ? Infinity : 0, ease: 'easeOut' }}
                style={{ transformOrigin: '744px 242px' }}
              />
            </g>

            {/* Magnification label below eyepiece */}
            <text
              x="744"
              y="376"
              textAnchor="middle"
              fill="#6EE7B7"
              fontSize="11"
              fontWeight="600"
              fontFamily="monospace"
            >
              100× OPTICAL FIELD · NCERT VISUALS
            </text>
          </motion.g>

          {/* 7. FLOATING BIOLOGY MOTIFS RISING ABOVE MICROSCOPE */}
          {FLOATING_MOTIFS.map((item, idx) => (
            <motion.g
              key={idx}
              initial={{ opacity: 0, y: 12, x: 0, scale: 0.85 }}
              animate={
                lensFocused
                  ? {
                      opacity: [0, 1, 1, 0.88],
                      y: [12, -48 - idx * 14],
                      x: [0, item.dx],
                      scale: [0.85, 1],
                    }
                  : { opacity: 0, y: 12, x: 0, scale: 0.85 }
              }
              transition={{
                duration: 1.1,
                delay: Math.max(0, item.delay - 2.0),
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <rect
                x={item.x - 48}
                y={item.y - 16}
                width="96"
                height="24"
                rx="6"
                fill="#0A2028"
                fillOpacity="0.9"
                stroke="#34D399"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <text
                x={item.x}
                y={item.y}
                textAnchor="middle"
                fill="#A7F3D0"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {item.text}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Bottom Editorial Title Lockup + Smooth Progress Bar */}
      <div className="relative z-20 px-6 pb-7 sm:pb-9 flex flex-col items-center text-center gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-1"
        >
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Bio Lab
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {PHASE_LABELS[phase]}
          </p>
        </motion.div>

        <div className="w-56 sm:w-72 h-1 rounded-full bg-slate-800/90 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.9 : 4.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-left bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300"
          />
        </div>
      </div>
    </motion.div>
  );
};
