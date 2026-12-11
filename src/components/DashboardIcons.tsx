import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Geometric layered flame vector (replaces doodle/emoji flame).
 */
export const VectorStreakFlame: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10.4 2.2c.35 2.45-.85 4.2-2.25 5.65C6.8 9.25 5.5 10.6 5.5 12.6a4.5 4.5 0 0 0 9 0c0-2.65-1.3-4.65-2.4-6.15-.35 1.15-1 1.85-1.7 2.2.35-1.95.6-4.15 0-6.45Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M10 15.6a2.1 2.1 0 0 1-2.1-2.1c0-1.1.75-1.9 1.6-2.75.45-.45.8-1 .95-1.6.55.9 1.65 2.05 1.65 4.35a2.1 2.1 0 0 1-2.1 2.1Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * Precision duotone bullseye vector for NEET Target Goal.
 */
export const VectorGoalTarget: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <circle cx="10" cy="10" r="7.25" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />
    <circle cx="10" cy="10" r="1.75" fill="currentColor" />
  </svg>
);

/**
 * Minimal geometric share/export vector.
 */
export const VectorShareArrow: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 3.25v8.25M10 3.25 6.75 6.5M10 3.25l3.25 3.25"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.25 11.75v2.75a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2v-2.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Crisp filled geometric play triangle with softly rounded corners.
 */
export const VectorPlaySolid: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M6.4 4.55c0-1.02 1.11-1.65 1.98-1.12l8.2 4.95c.84.51.84 1.73 0 2.24l-8.2 4.95c-.87.53-1.98-.1-1.98-1.12V4.55Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * Sleek geometric prism-bolt vector for Daily 10 NCERT Traps (replaces emoji sparkles).
 */
export const VectorBoltSpark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M11.15 2.5 4.8 11.1h4.65L8.85 17.5l6.35-8.6h-4.65l.6-6.4Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Layered spaced-repetition card deck vector for due mistakes.
 */
export const VectorStackDue: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect
      x="3.25"
      y="5.5"
      width="11"
      height="11.25"
      rx="2.25"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M6.75 3.5h8A2.25 2.25 0 0 1 17 5.75v8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M6.5 9.5h4.5M6.5 12.75h3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Clean minimal circular reset arrow vector.
 */
export const VectorResetLoop: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 9.8a5.5 5.5 0 1 1 1.4 3.7"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <path
      d="M4.5 5.25v4.55h4.55"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Duotone geometric eye/lens vector for Tap to Reveal.
 */
export const VectorRevealEye: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M2.5 10c1.65-3.2 4.35-5 7.5-5s5.85 1.8 7.5 5c-1.65 3.2-4.35 5-7.5 5s-5.85-1.8-7.5-5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="10" r="2.25" fill="currentColor" />
  </svg>
);

/**
 * Duotone structured sheet vector for Short Notes.
 */
export const VectorNotesSheet: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 3.25h6.5L15.75 7.5v9.25a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-12a1.5 1.5 0 0 1 1.5-1.5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M11.25 3.25V7.5h4.5M6.75 10.5h6.5M6.75 13.75h4.25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Duotone verified paper vector for 37-Year PYQs.
 */
export const VectorPyqArchive: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect
      x="3.5"
      y="3"
      width="13"
      height="14"
      rx="2.25"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="m7 10.2 2 2 4-4.2"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Duotone precision control sliders vector for Custom Mock Builder.
 */
export const VectorMockSliders: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 6h13M3.5 10h13M3.5 14h13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
    <circle cx="7.25" cy="6" r="2" fill="currentColor" />
    <circle cx="13" cy="10" r="2" fill="currentColor" />
    <circle cx="8.75" cy="14" r="2" fill="currentColor" />
  </svg>
);

/**
 * Duotone ribbon vector for Bookmarks.
 */
export const VectorBookmarkRibbon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M5.5 4.25A1.75 1.75 0 0 1 7.25 2.5h5.5a1.75 1.75 0 0 1 1.75 1.75v13l-4.5-3-4.5 3v-13Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);
