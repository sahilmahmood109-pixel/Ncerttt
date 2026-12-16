import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import {
  ensureOrganicLabIntroMusicPlaying,
  isOrganicIntroMusicMuted,
  setOrganicIntroMusicMuted,
  stopOrganicLabIntroMusic,
} from '../utils/organicLabAudio';

interface OrganicLabIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'entering' | 'pouring' | 'reacting' | 'ready';

const PHASE_LABELS: Record<IntroPhase, string> = {
  entering: 'Entering Organic Chemistry Lab',
  pouring: 'Adding Reagent to Round-Bottom Flask',
  reacting: 'Synthesizing Organic Conversion Product',
  ready: 'Bench Ready · 328 HD NCERT Reactions Loaded',
};

const FLOATING_FORMULAS = [
  { text: 'R–OH → R–X', x: 468, y: 240, delay: 1.85, dx: -38 },
  { text: 'C₆H₅–CHO', x: 525, y: 235, delay: 2.05, dx: 44 },
  { text: 'Δ · hν', x: 496, y: 226, delay: 2.22, dx: 6 },
  { text: 'SN1 / SN2', x: 455, y: 215, delay: 2.38, dx: -56 },
];

export const OrganicLabIntro: React.FC<OrganicLabIntroProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>('entering');
  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState<boolean>(() => isOrganicIntroMusicMuted());
  const completedRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopOrganicLabIntroMusic();
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Ensure copyright-free procedural soundtrack plays for the intro (no-op if click already started it)
    ensureOrganicLabIntroMusicPlaying();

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
        stopOrganicLabIntroMusic();
      };
    }

    const tPour = window.setTimeout(() => setPhase('pouring'), 1150);
    const tReact = window.setTimeout(() => setPhase('reacting'), 2150);
    const tReady = window.setTimeout(() => setPhase('ready'), 3200);
    const tExit = window.setTimeout(() => setExiting(true), 4150);
    const tDone = window.setTimeout(finishOnce, 4580);

    return () => {
      window.clearTimeout(tPour);
      window.clearTimeout(tReact);
      window.clearTimeout(tReady);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
        skipTimerRef.current = null;
      }
      stopOrganicLabIntroMusic();
    };
  }, [finishOnce, shouldReduceMotion]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setOrganicIntroMusicMuted(next);
    if (!next) {
      ensureOrganicLabIntroMusicPlaying();
    }
  };

  const handleSkip = useCallback(() => {
    if (exiting || completedRef.current) return;
    stopOrganicLabIntroMusic();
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

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Organic Lab Animated Intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.03 : 1 }}
      transition={{ duration: exiting ? 0.36 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#071019] text-slate-100 select-none"
    >
      {/* Subtle architectural lab ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 52% at 52% 46%, rgba(16, 185, 129, 0.14), rgba(14, 165, 233, 0.06) 45%, rgba(7, 16, 25, 0.96) 80%)',
        }}
      />

      {/* Top minimal bar with Audio Mute Toggle & Skip Intro button */}
      <div className="relative z-20 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-6 gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400">
          <span className="font-mono text-emerald-400 tracking-wide">Know Your NCERT</span>
          <span aria-hidden="true">·</span>
          <span>Chemistry Practical</span>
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

      {/* Center Full-Stage Animated Chemistry Laboratory Scene */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-6 min-h-0">
        <svg
          viewBox="0 0 960 540"
          className="w-full max-w-[960px] max-h-[68vh] h-auto overflow-visible"
          role="img"
          aria-label="Scientist in a chemistry laboratory pouring reagents into a heated round-bottom flask to perform an organic synthesis reaction"
        >
          <defs>
            {/* Volumetric lab lamp glow */}
            <linearGradient id="ol-lamp-cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>

            {/* Bench surface */}
            <linearGradient id="ol-bench-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E2D3D" />
              <stop offset="100%" stopColor="#0F1924" />
            </linearGradient>

            {/* Glass reflection */}
            <linearGradient id="ol-glass-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
            </linearGradient>

            {/* Bunsen burner flame */}
            <linearGradient id="ol-flame-outer" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#FDE047" stopOpacity="0.88" />
            </linearGradient>

            {/* Scientist coat gradient */}
            <linearGradient id="ol-lab-coat" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            {/* Reagent stream gradient */}
            <linearGradient id="ol-pour-stream" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>

            {/* Clip path for Round-Bottom Flask liquid */}
            <clipPath id="ol-rbf-clip">
              <circle cx="502" cy="340" r="46" />
            </clipPath>

            {/* Clip path for Receiving Erlenmeyer Flask liquid */}
            <clipPath id="ol-conical-clip">
              <path d="M 702 350 L 732 350 L 760 416 Q 762 422 754 422 L 680 422 Q 672 422 674 416 Z" />
            </clipPath>

            {/* Soft reaction glow filter */}
            <filter id="ol-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. LAB BACK WALL & SUBTLE HEXAGONAL TILE GRID */}
          <g opacity="0.22">
            <rect x="40" y="34" width="880" height="390" rx="18" fill="#0B1622" stroke="#1E3A5F" strokeWidth="1.5" />
            {[110, 190, 270, 350].map((y) => (
              <line key={y} x1="40" y1={y} x2="920" y2={y} stroke="#1E3A5F" strokeWidth="0.7" strokeDasharray="4 8" />
            ))}
            {[180, 340, 500, 660, 820].map((x) => (
              <line key={x} x1={x} y1="34" x2={x} y2="424" stroke="#1E3A5F" strokeWidth="0.7" strokeDasharray="4 8" />
            ))}
          </g>

          {/* Subtle ambient benzene ring diagrams on laboratory glass board */}
          <g opacity="0.16" stroke="#34D399" strokeWidth="1.5" fill="none">
            <polygon points="150,120 174,106 198,120 198,148 174,162 150,148" />
            <circle cx="174" cy="134" r="14" strokeDasharray="4 3" />
            <line x1="198" y1="120" x2="218" y2="108" />
            <text x="221" y="112" fill="#34D399" stroke="none" fontSize="11" fontFamily="monospace">CHO</text>

            <polygon points="780,128 802,115 824,128 824,154 802,167 780,154" />
            <circle cx="802" cy="141" r="13" strokeDasharray="4 3" />
            <line x1="802" y1="115" x2="802" y2="96" />
            <text x="794" y="92" fill="#38BDF8" stroke="none" fontSize="11" fontFamily="monospace">OH</text>
          </g>

          {/* Overhead Lab Lamps + Light Cones */}
          <g>
            <polygon points="415,44 590,44 690,425 315,425" fill="url(#ol-lamp-cone)" />
            <rect x="410" y="34" width="184" height="10" rx="5" fill="#1E293B" stroke="#334155" strokeWidth="1.2" />
            <rect x="426" y="42" width="152" height="3.5" rx="2" fill="#7DD3FC" opacity="0.85" />
          </g>

          {/* 2. WALL REAGENT SHELF WITH LABELED CHEMISTRY BOTTLES */}
          <g>
            <rect x="570" y="162" width="290" height="8" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1" />
            <rect x="598" y="170" width="8" height="18" rx="2" fill="#1E293B" />
            <rect x="822" y="170" width="8" height="18" rx="2" fill="#1E293B" />

            {/* Amber Reagent Bottle 1: H2SO4 */}
            <g transform="translate(592, 108)">
              <rect x="9" y="0" width="16" height="8" rx="2" fill="#475569" />
              <path d="M 11 8 L 23 8 L 28 18 L 28 52 Q 28 54 25 54 L 9 54 Q 6 54 6 52 L 6 18 Z" fill="#78350F" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.3" />
              <rect x="8" y="26" width="18" height="18" rx="2" fill="#FEF3C7" />
              <text x="17" y="38" textAnchor="middle" fill="#78350F" fontSize="6.2" fontWeight="700" fontFamily="monospace">H₂SO₄</text>
            </g>

            {/* Cobalt Reagent Bottle 2: NaOH */}
            <g transform="translate(642, 114)">
              <rect x="9" y="0" width="14" height="7" rx="2" fill="#334155" />
              <path d="M 11 7 L 21 7 L 26 16 L 26 46 Q 26 48 23 48 L 9 48 Q 6 48 6 46 L 6 16 Z" fill="#0C4A6E" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.3" />
              <rect x="8" y="23" width="16" height="16" rx="2" fill="#E0F2FE" />
              <text x="16" y="33.5" textAnchor="middle" fill="#0C4A6E" fontSize="6.2" fontWeight="700" fontFamily="monospace">NaOH</text>
            </g>

            {/* Crimson/Amber Bottle 3: Br2 */}
            <g transform="translate(692, 110)">
              <rect x="8" y="0" width="16" height="7" rx="2" fill="#475569" />
              <path d="M 10 7 L 22 7 L 27 17 L 27 50 Q 27 52 24 52 L 8 52 Q 5 52 5 50 L 5 17 Z" fill="#7C2D12" stroke="#FB923C" strokeOpacity="0.7" strokeWidth="1.3" />
              <rect x="7" y="25" width="18" height="16" rx="2" fill="#FFEDD5" />
              <text x="16" y="36" textAnchor="middle" fill="#9A3412" fontSize="7" fontWeight="700" fontFamily="monospace">Br₂</text>
            </g>

            {/* Emerald Bottle 4: Et2O */}
            <g transform="translate(744, 116)">
              <rect x="8" y="0" width="14" height="6" rx="2" fill="#334155" />
              <path d="M 10 6 L 20 6 L 25 15 L 25 44 Q 25 46 22 46 L 8 46 Q 5 46 5 44 L 5 15 Z" fill="#064E3B" stroke="#34D399" strokeOpacity="0.65" strokeWidth="1.3" />
              <rect x="7" y="22" width="16" height="15" rx="2" fill="#D1FAE5" />
              <text x="15" y="32" textAnchor="middle" fill="#065F46" fontSize="6.2" fontWeight="700" fontFamily="monospace">Et₂O</text>
            </g>

            {/* Small Volumetric Flask on shelf */}
            <g transform="translate(796, 112)">
              <rect x="14" y="2" width="6" height="22" fill="url(#ol-glass-fill)" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="17" cy="36" r="14" fill="url(#ol-glass-fill)" stroke="#94A3B8" strokeWidth="1.2" />
              <path d="M 5 39 Q 17 34 29 39 A 14 14 0 0 1 5 39 Z" fill="#A855F7" opacity="0.7" />
            </g>
          </g>

          {/* 3. CHEMICAL LAB WORKBENCH COUNTERTOP */}
          <g>
            <rect x="30" y="422" width="900" height="18" rx="6" fill="url(#ol-bench-top)" stroke="#334155" strokeWidth="1.5" />
            <rect x="46" y="440" width="868" height="72" rx="4" fill="#0B131E" stroke="#1E293B" strokeWidth="1.2" />
            {/* Lab bench drawer lines */}
            <rect x="76" y="454" width="220" height="44" rx="4" fill="#0F1A28" stroke="#1E293B" strokeWidth="1" />
            <rect x="166" y="472" width="40" height="6" rx="3" fill="#334155" />
            <rect x="370" y="454" width="220" height="44" rx="4" fill="#0F1A28" stroke="#1E293B" strokeWidth="1" />
            <rect x="460" y="472" width="40" height="6" rx="3" fill="#334155" />
            <rect x="664" y="454" width="220" height="44" rx="4" fill="#0F1A28" stroke="#1E293B" strokeWidth="1" />
            <rect x="754" y="472" width="40" height="6" rx="3" fill="#334155" />
          </g>

          {/* 4. TEST TUBE RACK ON LEFT SIDE OF BENCH */}
          <g transform="translate(88, 336)">
            {/* Rack back bar */}
            <rect x="0" y="18" width="124" height="7" rx="2" fill="#334155" />
            {[
              { x: 14, color: '#10B981', h: 34 },
              { x: 42, color: '#38BDF8', h: 42 },
              { x: 70, color: '#F59E0B', h: 28 },
              { x: 98, color: '#F43F5E', h: 38 },
            ].map((tube, idx) => (
              <g key={idx} transform={`translate(${tube.x}, 0)`}>
                <rect x="0" y="0" width="14" height="78" rx="7" fill="url(#ol-glass-fill)" stroke="#94A3B8" strokeWidth="1.3" />
                <path
                  d={`M 2 ${76 - tube.h} L 12 ${76 - tube.h} L 12 71 A 5 5 0 0 1 2 71 Z`}
                  fill={tube.color}
                  opacity="0.82"
                />
                {/* Tiny animated rising bubble inside test tube */}
                <motion.circle
                  cx="7"
                  r="1.8"
                  fill="#FFFFFF"
                  initial={{ cy: 70, opacity: 0 }}
                  animate={{ cy: [70, 76 - tube.h + 4], opacity: [0, 0.85, 0] }}
                  transition={{
                    duration: 1.5 + idx * 0.25,
                    repeat: Infinity,
                    delay: idx * 0.35,
                    ease: 'easeOut',
                  }}
                />
              </g>
            ))}
            {/* Rack front & base */}
            <rect x="0" y="46" width="124" height="6" rx="2" fill="#475569" />
            <rect x="-4" y="80" width="132" height="8" rx="3" fill="#334155" />
            <rect x="4" y="18" width="6" height="62" fill="#475569" />
            <rect x="114" y="18" width="6" height="62" fill="#475569" />
          </g>

          {/* 5. ANIMATED SCIENTIST WALKING IN & PERFORMING PRACTICAL */}
          <motion.g
            initial={{ x: -200, opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              y: phase === 'entering' ? [0, -5, 0, -4, 0] : 0,
            }}
            transition={{
              x: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.45 },
              y: { duration: 1.05, ease: 'easeInOut' },
            }}
          >
            {/* Subtle standing floor shadow */}
            <ellipse cx="322" cy="424" rx="54" ry="7" fill="#020617" opacity="0.5" />

            {/* Lower legs behind bench */}
            <rect x="298" y="388" width="18" height="36" rx="6" fill="#1E293B" />
            <rect x="326" y="388" width="18" height="36" rx="6" fill="#1E293B" />

            {/* Torso / Crisp White Lab Coat */}
            <motion.g
              animate={{
                rotate: phase === 'pouring' ? 4 : phase === 'reacting' ? 2 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '322px 350px' }}
            >
              {/* Back left arm (stabilizing at bench) */}
              <path
                d="M 284 268 Q 258 308 272 346 L 290 344 Q 282 312 298 282 Z"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              {/* Left teal nitrile gloved hand */}
              <ellipse cx="282" cy="348" rx="10" ry="8" fill="#14B8A6" />

              {/* Lab Coat Body */}
              <path
                d="M 280 248 Q 322 238 364 248 L 376 394 Q 322 402 268 394 Z"
                fill="url(#ol-lab-coat)"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              {/* Shirt & Tie V-neck under lab coat */}
              <polygon points="306,245 338,245 322,292" fill="#0F172A" />
              <polygon points="319,252 325,252 327,282 322,290 317,282" fill="#10B981" />
              {/* Coat Lapels */}
              <path d="M 306 245 L 296 276 L 322 292" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <path d="M 338 245 L 348 276 L 322 292" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              {/* Center Coat Line & Buttons */}
              <line x1="322" y1="292" x2="322" y2="396" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="328" cy="316" r="2.3" fill="#64748B" />
              <circle cx="328" cy="344" r="2.3" fill="#64748B" />
              {/* Coat Pocket with Pen & ID Clip */}
              <rect x="336" y="302" width="24" height="19" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.1" />
              <line x1="344" y1="295" x2="344" y2="305" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="351" y1="297" x2="351" y2="305" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />

              {/* Head & Neck */}
              <rect x="313" y="228" width="18" height="20" rx="6" fill="#F3C6A5" />
              <motion.g
                animate={{
                  rotate: phase === 'pouring' ? 7 : phase === 'reacting' ? 4 : phase === 'ready' ? -3 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '322px 232px' }}
              >
                {/* Face */}
                <ellipse cx="323" cy="202" rx="28" ry="31" fill="#F5CBA7" />
                {/* Ear */}
                <ellipse cx="295" cy="204" rx="5.5" ry="8" fill="#E5B28B" />
                {/* Styled Hair */}
                <path
                  d="M 294 196 C 292 168 318 158 342 169 C 354 175 354 192 349 196 C 344 182 328 178 310 182 C 302 184 298 190 294 196 Z"
                  fill="#1E293B"
                />
                {/* Protective Lab Goggles */}
                <rect x="303" y="191" width="46" height="18" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
                <rect x="307" y="194" width="17" height="12" rx="4" fill="#38BDF8" fillOpacity="0.28" />
                <rect x="328" y="194" width="17" height="12" rx="4" fill="#38BDF8" fillOpacity="0.28" />
                {/* Goggle glare streaks */}
                <line x1="310" y1="196" x2="316" y2="203" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                <line x1="331" y1="196" x2="337" y2="203" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                {/* Eyes looking attentively toward flask */}
                <circle cx="318" cy="200" r="2.4" fill="#0F172A" />
                <circle cx="339" cy="200" r="2.4" fill="#0F172A" />
                {/* Focused smile */}
                <path
                  d={phase === 'ready' ? 'M 317 217 Q 326 225 335 217' : 'M 319 218 Q 326 221 333 218'}
                  fill="none"
                  stroke="#9A5B3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* RIGHT ARM + POURING REAGENT BEAKER (Articulated!) */}
              <motion.g
                initial={{ rotate: 16 }}
                animate={{
                  rotate:
                    phase === 'entering'
                      ? 14
                      : phase === 'pouring'
                      ? -22
                      : phase === 'reacting'
                      ? -14
                      : -4,
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '354px 264px' }}
              >
                {/* Lab coat sleeve extending toward flask */}
                <path
                  d="M 350 256 L 424 270 L 420 290 L 346 278 Z"
                  fill="#F1F5F9"
                  stroke="#94A3B8"
                  strokeWidth="1.4"
                />
                {/* Gloved right hand */}
                <ellipse cx="428" cy="279" rx="11" ry="9" fill="#14B8A6" />

                {/* Reagent Beaker held in right hand */}
                <motion.g
                  animate={{
                    rotate: phase === 'pouring' ? 42 : phase === 'reacting' ? 28 : 0,
                  }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '442px 272px' }}
                >
                  <path
                    d="M 426 244 L 462 244 L 458 292 Q 457 296 452 296 L 434 296 Q 429 296 428 292 Z"
                    fill="url(#ol-glass-fill)"
                    stroke="#BAE6FD"
                    strokeWidth="1.6"
                  />
                  {/* Pour spout */}
                  <path d="M 462 244 L 468 242 L 461 251" fill="none" stroke="#BAE6FD" strokeWidth="1.6" />
                  {/* Amber reagent liquid inside beaker */}
                  <motion.path
                    d="M 429 266 L 459 266 L 456 293 L 432 293 Z"
                    fill="#F59E0B"
                    opacity="0.88"
                    animate={{
                      opacity: phase === 'ready' ? 0.35 : 0.88,
                    }}
                    transition={{ duration: 0.8 }}
                  />
                  {/* Graduation marks */}
                  <line x1="432" y1="258" x2="440" y2="258" stroke="#E0F2FE" strokeWidth="1" opacity="0.7" />
                  <line x1="432" y1="270" x2="438" y2="270" stroke="#E0F2FE" strokeWidth="1" opacity="0.7" />
                  <line x1="432" y1="282" x2="440" y2="282" stroke="#E0F2FE" strokeWidth="1" opacity="0.7" />
                </motion.g>
              </motion.g>
            </motion.g>
          </motion.g>

          {/* 6. HERO REACTION APPARATUS: RETORT STAND + BUNSEN BURNER + ROUND-BOTTOM FLASK + CONDENSER */}
          <g>
            {/* Retort Stand Base & Vertical Rod */}
            <rect x="442" y="414" width="122" height="8" rx="3" fill="#475569" />
            <rect x="554" y="182" width="7" height="234" rx="3" fill="#64748B" />
            {/* Clamp holding flask neck */}
            <rect x="515" y="274" width="46" height="6" rx="2" fill="#94A3B8" />
            <rect x="550" y="270" width="15" height="14" rx="3" fill="#475569" />

            {/* Tripod Stand & Wire Gauze */}
            <rect x="462" y="388" width="80" height="5" rx="2" fill="#64748B" />
            <line x1="472" y1="393" x2="462" y2="422" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="532" y1="393" x2="542" y2="422" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />

            {/* Bunsen Burner */}
            <rect x="488" y="414" width="28" height="8" rx="2" fill="#334155" />
            <rect x="498" y="399" width="8" height="16" rx="1.5" fill="#94A3B8" />
            {/* Animated Flickering Bunsen Flame */}
            <motion.g
              animate={{
                scaleY: [1, 1.16, 0.94, 1.1, 1],
                scaleX: [1, 0.93, 1.06, 0.96, 1],
              }}
              transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '502px 399px' }}
            >
              <path
                d="M 502 374 C 511 386 512 397 502 399 C 492 397 493 386 502 374 Z"
                fill="url(#ol-flame-outer)"
              />
              <path
                d="M 502 383 C 506 390 506 397 502 398 C 498 397 498 390 502 383 Z"
                fill="#E0F2FE"
              />
            </motion.g>

            {/* LIVE POURING REAGENT STREAM FROM BEAKER INTO FLASK NECK */}
            <motion.path
              d="M 484 226 Q 499 242 501 268 L 501 334"
              fill="none"
              stroke="url(#ol-pour-stream)"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: phase === 'pouring' ? 1 : phase === 'reacting' ? 1 : 0,
                opacity: phase === 'pouring' ? 0.95 : phase === 'reacting' ? [0.85, 0] : 0,
              }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
            />

            {/* Radial Chemical Synthesis Pulse Behind Flask */}
            <motion.circle
              cx="502"
              cy="340"
              r="54"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.5"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={
                phase === 'reacting' || phase === 'ready'
                  ? { scale: [0.85, 1.55, 1.85], opacity: [0.65, 0.25, 0] }
                  : { scale: 0.7, opacity: 0 }
              }
              transition={{ duration: 1.4, repeat: phase === 'reacting' ? Infinity : 0, ease: 'easeOut' }}
              style={{ transformOrigin: '502px 340px' }}
            />

            {/* Liquid Inside Round-Bottom Flask (Color Shifts Amber -> Luminous Emerald!) */}
            <g clipPath="url(#ol-rbf-clip)">
              <motion.rect
                x="450"
                width="104"
                height="96"
                initial={{ y: 356, fill: '#0EA5E9' }}
                animate={{
                  y:
                    phase === 'entering'
                      ? 356
                      : phase === 'pouring'
                      ? 336
                      : 328,
                  fill:
                    phase === 'entering'
                      ? '#0EA5E9'
                      : phase === 'pouring'
                      ? '#F59E0B'
                      : '#10B981',
                }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                opacity="0.88"
              />
              {/* Animated swirling liquid meniscus highlight */}
              <motion.ellipse
                cx="502"
                rx="48"
                ry="6"
                fill="#FFFFFF"
                opacity="0.22"
                animate={{
                  cy: phase === 'entering' ? 356 : phase === 'pouring' ? 336 : 328,
                  rx: [44, 48, 44],
                }}
                transition={{
                  cy: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                  rx: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
                }}
              />

              {/* Effervescent reaction bubbles inside the flask */}
              {[
                { cx: 484, r: 3.2, d: 0.0 },
                { cx: 498, r: 4.0, d: 0.2 },
                { cx: 512, r: 2.8, d: 0.4 },
                { cx: 505, r: 3.5, d: 0.65 },
                { cx: 490, r: 2.6, d: 0.85 },
              ].map((b, i) => (
                <motion.circle
                  key={i}
                  cx={b.cx}
                  r={b.r}
                  fill="#ECFDF5"
                  initial={{ cy: 382, opacity: 0 }}
                  animate={
                    phase === 'pouring' || phase === 'reacting' || phase === 'ready'
                      ? { cy: [380, 326], opacity: [0, 0.9, 0] }
                      : { cy: 382, opacity: 0 }
                  }
                  transition={{
                    duration: 1.05,
                    repeat: Infinity,
                    delay: b.d,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </g>

            {/* Round-Bottom Flask Glass Outline & Neck */}
            <path
              d="M 488 260 L 488 296 A 48 48 0 1 0 516 296 L 516 260"
              fill="url(#ol-glass-fill)"
              stroke="#E0F2FE"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="502" cy="260" rx="16" ry="4" fill="#0F172A" stroke="#BAE6FD" strokeWidth="1.8" />
            {/* Crisp curved glass specular reflection */}
            <path
              d="M 468 326 A 36 36 0 0 1 482 304"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Side-Arm Distillation / Liebig Condenser Tube to Receiving Conical Flask */}
            <path
              d="M 516 278 L 548 278 L 696 344 L 716 352"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Glass Water Jacket around Condenser */}
            <path
              d="M 564 276 L 682 328 L 674 344 L 556 292 Z"
              fill="#38BDF8"
              fillOpacity="0.16"
              stroke="#7DD3FC"
              strokeWidth="1.4"
            />

            {/* Glowing Distillate Droplet traveling through Condenser */}
            <motion.circle
              r="3.8"
              fill="#34D399"
              filter="url(#ol-glow)"
              initial={{ cx: 548, cy: 278, opacity: 0 }}
              animate={
                phase === 'reacting' || phase === 'ready'
                  ? {
                      cx: [548, 622, 696, 717, 717],
                      cy: [278, 311, 344, 355, 405],
                      opacity: [0, 1, 1, 1, 0],
                    }
                  : { cx: 548, cy: 278, opacity: 0 }
              }
              transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Receiving Conical Flask (Erlenmeyer) on Right */}
            <g clipPath="url(#ol-conical-clip)">
              <motion.rect
                x="670"
                width="96"
                height="80"
                fill="#10B981"
                opacity="0.82"
                initial={{ y: 416 }}
                animate={{ y: phase === 'reacting' || phase === 'ready' ? 388 : 412 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </g>
            <path
              d="M 705 338 L 705 352 L 674 416 Q 672 422 680 422 L 754 422 Q 762 422 760 416 L 729 352 L 729 338"
              fill="url(#ol-glass-fill)"
              stroke="#E0F2FE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <ellipse cx="717" cy="338" rx="13" ry="3.5" fill="#0F172A" stroke="#BAE6FD" strokeWidth="1.6" />

            {/* Vapor Wisps Rising from Heated Flask */}
            {[0, 1, 2].map((w) => (
              <motion.path
                key={w}
                d={`M ${496 + w * 6} 254 Q ${486 + w * 12} 226 ${504 + w * 4} 198`}
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ opacity: 0, y: 8 }}
                animate={
                  phase === 'pouring' || phase === 'reacting' || phase === 'ready'
                    ? { opacity: [0, 0.55, 0], y: [8, -28] }
                    : { opacity: 0 }
                }
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  delay: w * 0.35,
                  ease: 'easeOut',
                }}
              />
            ))}
          </g>

          {/* 7. FLOATING ORGANIC SYNTHESIS REACTION MOTIFS RISING FROM THE PRACTICAL */}
          {FLOATING_FORMULAS.map((item, idx) => (
            <motion.g
              key={idx}
              initial={{ opacity: 0, y: 12, x: 0, scale: 0.85 }}
              animate={
                phase === 'reacting' || phase === 'ready'
                  ? {
                      opacity: [0, 1, 1, 0.85],
                      y: [12, -52 - idx * 14],
                      x: [0, item.dx],
                      scale: [0.85, 1],
                    }
                  : { opacity: 0 }
              }
              transition={{
                duration: 1.15,
                delay: Math.max(0, item.delay - 2.0),
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <rect
                x={item.x - 42}
                y={item.y - 16}
                width="84"
                height="24"
                rx="6"
                fill="#0F1F2E"
                fillOpacity="0.88"
                stroke="#34D399"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <text
                x={item.x}
                y={item.y}
                textAnchor="middle"
                fill="#A7F3D0"
                fontSize="11.5"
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
            Organic Lab
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {PHASE_LABELS[phase]}
          </p>
        </motion.div>

        {/* Sleek Reaction Progress Bar */}
        <div className="w-56 sm:w-72 h-1 rounded-full bg-slate-800/90 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.9 : 4.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-300"
          />
        </div>
      </div>
    </motion.div>
  );
};
