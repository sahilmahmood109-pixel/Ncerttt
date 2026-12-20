import React from 'react';

interface IllustrationProps {
  className?: string;
  animated?: boolean;
}

/**
 * Minimal charming study mascot line-art (inspired by playful EdTech countdown characters).
 */
export const StudyMascotDoodle: React.FC<IllustrationProps> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 88 88" fill="none" className={className} aria-hidden="true">
    {/* Tiny motivational label */}
    <text
      x="58"
      y="14"
      textAnchor="middle"
      fontSize="7.5"
      fontWeight="700"
      letterSpacing="0.06em"
      fill="currentColor"
      className="text-indigo-600/80 dark:text-indigo-300/85 kyn-mascot-label"
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      GO STUDY!
    </text>
    {/* Tiny floating sparkle stars */}
    <path
      d="M21 20l1.4 3.2L25.6 24.6l-3.2 1.4L21 29.2l-1.4-3.2-3.2-1.4 3.2-1.4L21 20Z"
      fill="#6366F1"
      fillOpacity="0.72"
      className="kyn-mascot-sparkle"
    />
    <circle
      cx="72"
      cy="27"
      r="2"
      fill="#10B981"
      fillOpacity="0.78"
      className="kyn-mascot-dot"
    />

    {/* Animated mascot body + face + arms */}
    <g className="kyn-mascot-body">
      {/* Little character body */}
      <path
        d="M36 74V46c0-9 5.5-15 13-15s13 6 13 15v28"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blinking eyes */}
      <g className="kyn-mascot-eyes">
        <circle cx="44.5" cy="43" r="1.8" fill="currentColor" />
        <circle cx="53.5" cy="43" r="1.8" fill="currentColor" />
      </g>
      {/* Determined little smile */}
      <path
        d="M46.5 48.2c1.5 1.3 3.5 1.3 5 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Cute waving arm pointing up with pencil */}
      <g className="kyn-mascot-wave">
        <path
          d="M36 56c-6-2-10-6.5-11.5-12"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Pencil in hand */}
        <path
          d="M21 34l6.5 10.5"
          stroke="#4F46E5"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M19.8 32.1l2.8 1.2-1.8 1.4-1-2.6Z"
          fill="#F59E0B"
        />
      </g>
      {/* Right arm holding tiny NCERT book */}
      <g className="kyn-mascot-book">
        <path
          d="M62 56c4.5 1.5 8 5 9 9.5"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <rect
          x="62"
          y="62"
          width="15"
          height="11"
          rx="2"
          fill="#EEF2FF"
          stroke="#4F46E5"
          strokeWidth="1.8"
        />
        <path d="M69.5 62v11" stroke="#4F46E5" strokeWidth="1.4" />
      </g>
    </g>
  </svg>
);

/**
 * Colorful flat-vector Physics chalkboard (E = mc^2) illustration.
 */
export const PhysicsIllustration: React.FC<IllustrationProps> = ({
  className = 'w-12 h-12',
  animated = false,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Stand legs */}
    <path
      d="M21 48l-4 9M43 48l4 9M32 48v8"
      stroke="#94A3B8"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Chalkboard frame */}
    <rect
      x="9"
      y="12"
      width="46"
      height="35"
      rx="5"
      fill="#FFF7ED"
      stroke="#334155"
      strokeWidth="2.4"
    />
    <rect
      x="13"
      y="16"
      width="38"
      height="27"
      rx="2.5"
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth="1.2"
    />
    {/* Top board clip bar */}
    <rect x="24" y="9" width="16" height="5" rx="2.5" fill="#F43F5E" />
    {/* E = mc^2 formula */}
    <text
      x="32"
      y="29"
      textAnchor="middle"
      fontSize="10.5"
      fontWeight="700"
      fill="#1E1B4B"
      className={animated ? 'kyn-phy-formula' : undefined}
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      E=mc²
    </text>
    {/* Subtle wave curve */}
    <path
      d="M19 37c3-4 6-4 9 0s6 4 9 0 6-4 8-1"
      stroke="#F43F5E"
      strokeWidth="2"
      strokeLinecap="round"
      className={animated ? 'kyn-phy-wave' : undefined}
    />
    {/* Chalk tray accent */}
    <rect
      x="35"
      y="42.5"
      width="9"
      height="2.4"
      rx="1.2"
      fill="#F59E0B"
      className={animated ? 'kyn-phy-chalk' : undefined}
    />
  </svg>
);

/**
 * Colorful flat-vector Chemistry molecular benzene + bond nodes illustration.
 */
export const ChemistryIllustration: React.FC<IllustrationProps> = ({
  className = 'w-12 h-12',
  animated = false,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Soft glow halo */}
    <circle
      cx="32"
      cy="32"
      r="22"
      fill="#38BDF8"
      fillOpacity="0.14"
      className={animated ? 'kyn-chem-halo' : undefined}
    />
    {/* Outer bond extensions */}
    <path
      d="M32 10v7M51 21l-6 3.5M51 43l-6-3.5M32 54v-7M13 43l6-3.5M13 21l6 3.5"
      stroke="#0284C7"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Central Hexagon */}
    <polygon
      points="32,16 45.5,24 45.5,40 32,48 18.5,40 18.5,24"
      fill="#BAE6FD"
      fillOpacity="0.55"
      stroke="#0369A1"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Inner aromatic resonance circle */}
    <circle
      cx="32"
      cy="32"
      r="7.5"
      fill="#FFFFFF"
      fillOpacity="0.7"
      stroke="#0284C7"
      strokeWidth="2"
      strokeDasharray="3.5 2.5"
      className={animated ? 'kyn-chem-spin' : undefined}
    />
    {/* Atom nodes */}
    <circle
      cx="32"
      cy="10"
      r="3.4"
      fill="#0EA5E9"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-1' : undefined}
    />
    <circle
      cx="51"
      cy="21"
      r="3.4"
      fill="#6366F1"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-2' : undefined}
    />
    <circle
      cx="51"
      cy="43"
      r="3.4"
      fill="#0EA5E9"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-3' : undefined}
    />
    <circle
      cx="32"
      cy="54"
      r="3.4"
      fill="#F59E0B"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-4' : undefined}
    />
    <circle
      cx="13"
      cy="43"
      r="3.4"
      fill="#0EA5E9"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-5' : undefined}
    />
    <circle
      cx="13"
      cy="21"
      r="3.4"
      fill="#10B981"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      className={animated ? 'kyn-chem-atom kyn-chem-atom-6' : undefined}
    />
  </svg>
);

/**
 * Colorful flat-vector Biology eukaryotic cell & chloroplast illustration.
 */
export const BiologyCellIllustration: React.FC<IllustrationProps> = ({
  className = 'w-12 h-12',
  animated = false,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Outer cell membrane */}
    <path
      d="M18 17c7-6 22-7 30-1 8 6 10 19 5 29-5 10-18 13-29 10-11-3-16-14-14-24 1-6 4-11 8-14Z"
      fill="#D1FAE5"
      stroke="#059669"
      strokeWidth="2.3"
      className={animated ? 'kyn-bio-breathe' : undefined}
    />
    {/* Nucleus */}
    <g className={animated ? 'kyn-bio-nucleus' : undefined}>
      <circle cx="29" cy="28" r="9.5" fill="#A7F3D0" stroke="#047857" strokeWidth="2" />
      <circle cx="29" cy="28" r="3.8" fill="#059669" />
    </g>
    {/* Mitochondrion */}
    <g className={animated ? 'kyn-bio-float' : undefined}>
      <rect
        x="38"
        y="35"
        width="13"
        height="7.5"
        rx="3.75"
        transform="rotate(-24 38 35)"
        fill="#FDE68A"
        stroke="#D97706"
        strokeWidth="1.7"
      />
      <path
        d="M41 37.5l2.5 1.2 1.8-2 2.2 1.2"
        stroke="#B45309"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    {/* Chloroplast / Ribosome dots */}
    <ellipse
      cx="22"
      cy="43"
      rx="4.5"
      ry="2.6"
      fill="#34D399"
      stroke="#047857"
      strokeWidth="1.4"
      className={animated ? 'kyn-bio-float' : undefined}
    />
    <circle cx="43" cy="22" r="2.2" fill="#10B981" className={animated ? 'kyn-bio-twinkle' : undefined} />
    <circle cx="47" cy="26" r="1.5" fill="#059669" className={animated ? 'kyn-bio-twinkle' : undefined} />
    <circle cx="19" cy="24" r="1.6" fill="#10B981" className={animated ? 'kyn-bio-twinkle' : undefined} />
  </svg>
);

/**
 * Colorful flat-vector Zoology DNA double-helix illustration.
 */
export const ZoologyDnaIllustration: React.FC<IllustrationProps> = ({
  className = 'w-12 h-12',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="22" fill="#818CF8" fillOpacity="0.14" />
    {/* Base pair rungs */}
    <path
      d="M23 19h18M25 25h14M25 39h14M23 45h18"
      stroke="#10B981"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Left-to-right helix strand */}
    <path
      d="M21 12c0 12 22 10 22 20s-22 10-22 20"
      stroke="#4F46E5"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Right-to-left helix strand */}
    <path
      d="M43 12c0 12-22 10-22 20s22 10 22 20"
      stroke="#6366F1"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeOpacity="0.75"
    />
    {/* End nodes */}
    <circle cx="21" cy="12" r="3" fill="#4F46E5" />
    <circle cx="43" cy="12" r="3" fill="#10B981" />
    <circle cx="21" cy="52" r="3" fill="#10B981" />
    <circle cx="43" cy="52" r="3" fill="#4F46E5" />
  </svg>
);

/**
 * Multi-color flat-vector Mistake Book icon (Quick Analysis card).
 */
export const QuickAnalysisMistakeIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    {/* Book cover */}
    <rect x="6" y="5" width="22" height="26" rx="4" fill="#6366F1" fillOpacity="0.18" stroke="#4F46E5" strokeWidth="1.6" />
    <rect x="6" y="5" width="5.5" height="26" rx="2" fill="#4F46E5" />
    {/* Page tabs */}
    <rect x="28" y="10" width="3" height="4.5" rx="1" fill="#F43F5E" />
    <rect x="28" y="16.5" width="3" height="4.5" rx="1" fill="#F59E0B" />
    <rect x="28" y="23" width="3" height="4.5" rx="1" fill="#10B981" />
    {/* Crisp X badge */}
    <rect x="15" y="12.5" width="9" height="9" rx="2.5" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="1.5" />
    <path d="M17.5 15l4 4m0-4-4 4" stroke="#F43F5E" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Multi-color flat-vector Leaderboard / Analytics Podium Trophy icon.
 */
export const QuickAnalysisTrophyIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    {/* Podium blocks */}
    <rect x="5" y="23" width="8" height="8" rx="1.8" fill="#818CF8" />
    <rect x="14" y="19" width="8" height="12" rx="1.8" fill="#4F46E5" />
    <rect x="23" y="25" width="8" height="6" rx="1.8" fill="#A5B4FC" />
    {/* Golden Trophy cup */}
    <path
      d="M14 7.5h8v4.2a4 4 0 0 1-8 0V7.5Z"
      fill="#FBBF24"
      stroke="#D97706"
      strokeWidth="1.5"
    />
    <path d="M14 9h-2a2 2 0 0 0 2 2.8M22 9h2a2 2 0 0 1-2 2.8" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M18 15.7V18M15.5 18.5h5" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Multi-color flat-vector Bookmarked Sheet + Star Ribbon icon.
 */
export const QuickAnalysisBookmarkIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    {/* Crisp paper */}
    <rect x="7" y="5" width="21" height="26" rx="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
    <path d="M11 13h7M11 18h12M11 23h9" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
    {/* Blue/Indigo ribbon with gold star */}
    <path d="M21 5h5.5v11.5l-2.75-2-2.75 2V5Z" fill="#4F46E5" />
    <circle cx="23.75" cy="9.5" r="2" fill="#FBBF24" />
  </svg>
);

/**
 * Studio-grade layered vector NCERT Short Notes Revision Sheets + Highlighter icon.
 */
export const ToolkitNotesIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-not-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EFF6FF" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>
      <linearGradient id="tk-not-pen" x1="27" y1="26" x2="40" y2="39" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-not-bg)" stroke="#93C5FD" strokeWidth="1.2" />
    {/* Tilted back revision sheet for depth */}
    <rect
      x="15"
      y="9"
      width="20"
      height="25"
      rx="3.5"
      transform="rotate(7 25 21.5)"
      fill="#BFDBFE"
      stroke="#60A5FA"
      strokeWidth="1.2"
    />
    {/* Front crisp revision sheet with dog-ear fold */}
    <path
      d="M12.5 13A3 3 0 0 1 15.5 10h11.2L33 16.3V35a3 3 0 0 1-3 3H15.5a3 3 0 0 1-3-3V13Z"
      fill="#FFFFFF"
      stroke="#2563EB"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M26.5 10v4.3a2 2 0 0 0 2 2H33L26.5 10Z"
      fill="#DBEAFE"
      stroke="#2563EB"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Highlighted high-yield bar */}
    <rect x="16" y="16.5" width="8.5" height="3.2" rx="1.6" fill="#FDE047" />
    {/* Structured revision rows */}
    <circle cx="17.2" cy="24" r="1.2" fill="#3B82F6" />
    <path d="M20.2 24h8.8" stroke="#1E40AF" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="17.2" cy="28.5" r="1.2" fill="#10B981" />
    <path d="M20.2 28.5h7.2" stroke="#60A5FA" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="17.2" cy="33" r="1.2" fill="#F59E0B" />
    <path d="M20.2 33h5" stroke="#93C5FD" strokeWidth="1.7" strokeLinecap="round" />
    {/* Crisp angled stylus / highlighter */}
    <g transform="translate(27, 25) rotate(-40 6 6)">
      <rect x="2.5" y="1" width="5.2" height="12.5" rx="1.8" fill="url(#tk-not-pen)" stroke="#FFFFFF" strokeWidth="1.1" />
      <path d="M3.2 13.5h3.8l-1.9 3.2-1.9-3.2Z" fill="#FACC15" />
    </g>
  </svg>
);

/**
 * Studio-grade layered vector NCERT LineWise (Tap-to-Reveal + Audio Tutor) icon.
 */
export const ToolkitRevealIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-rev-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ECFDF5" />
        <stop offset="100%" stopColor="#D1FAE5" />
      </linearGradient>
      <linearGradient id="tk-rev-iris" x1="22" y1="21" x2="34" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-rev-bg)" stroke="#6EE7B7" strokeWidth="1.2" />
    {/* NCERT page card */}
    <rect
      x="9.5"
      y="10.5"
      width="22"
      height="26"
      rx="3.8"
      fill="#FFFFFF"
      stroke="#059669"
      strokeWidth="1.6"
    />
    {/* Text lines + hidden/revealed gold highlight strip */}
    <path d="M13.5 16h11.5" stroke="#94A3B8" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="13" y="19.5" width="14.5" height="4.2" rx="2" fill="#FEF08A" stroke="#EAB308" strokeWidth="0.9" />
    <path d="M13.5 27.5h8.5M13.5 31.5h6" stroke="#CBD5E1" strokeWidth="1.7" strokeLinecap="round" />
    {/* Audio tutor sound-wave arcs (top-right) */}
    <path
      d="M34.5 13.2a5 5 0 0 1 3.3 4.6M36.5 10.5a8.2 8.2 0 0 1 4.5 7.3"
      stroke="#10B981"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {/* Crisp Reveal Eye Lens floating over line */}
    <g>
      <path
        d="M17.5 30.2c2.5-4.3 6.2-6.4 10.8-6.4s8.3 2.1 10.8 6.4c-2.5 4.3-6.2 6.4-10.8 6.4s-8.3-2.1-10.8-6.4Z"
        fill="#FFFFFF"
        stroke="#059669"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="28.3" cy="30.2" r="4.1" fill="url(#tk-rev-iris)" />
      <circle cx="28.3" cy="30.2" r="1.7" fill="#064E3B" />
      <circle cx="29.6" cy="28.9" r="1" fill="#FFFFFF" />
    </g>
  </svg>
);

/**
 * Studio-grade layered vector 37-Year PYQ Verified Archive icon.
 */
export const ToolkitPyqIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-pyq-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EEF2FF" />
        <stop offset="100%" stopColor="#E0E7FF" />
      </linearGradient>
      <linearGradient id="tk-pyq-seal" x1="25" y1="24" x2="40" y2="39" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-pyq-bg)" stroke="#A5B4FC" strokeWidth="1.2" />
    {/* Back stacked exam paper */}
    <rect x="13" y="9" width="21" height="25" rx="3.5" fill="#C7D2FE" stroke="#6366F1" strokeWidth="1.2" />
    {/* Front NEET Archive sheet */}
    <rect x="10" y="12.5" width="22" height="25.5" rx="3.5" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.6" />
    {/* Header band */}
    <path d="M10 16a3.5 3.5 0 0 1 3.5-3.5h15A3.5 3.5 0 0 1 32 16v2.2H10V16Z" fill="#4F46E5" />
    <circle cx="14" cy="15.3" r="1" fill="#C7D2FE" />
    <circle cx="17.5" cy="15.3" r="1" fill="#C7D2FE" />
    {/* OMR-style bubbles + lines */}
    <circle cx="14.5" cy="23.2" r="1.5" fill="#4F46E5" />
    <path d="M18.2 23.2h9" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="14.5" cy="28" r="1.5" stroke="#818CF8" strokeWidth="1.3" />
    <path d="M18.2 28h7.2" stroke="#A5B4FC" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="14.5" cy="32.8" r="1.5" fill="#10B981" />
    <path d="M18.2 32.8h5.5" stroke="#A5B4FC" strokeWidth="1.6" strokeLinecap="round" />
    {/* Verified PYQ Ribbon Seal */}
    <path d="M29.5 34.5v5.5l2.8-1.6 2.7 1.6v-5.5" fill="#F59E0B" />
    <circle cx="32.3" cy="30.5" r="7.2" fill="url(#tk-pyq-seal)" stroke="#FFFFFF" strokeWidth="1.8" />
    <path
      d="m29.1 30.6 2.1 2.2 4.3-4.5"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Studio-grade layered vector Custom Mock Precision Chronometer icon.
 */
export const ToolkitMockIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-mck-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>
      <linearGradient id="tk-mck-bezel" x1="12" y1="14" x2="36" y2="39" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-mck-bg)" stroke="#FCD34D" strokeWidth="1.2" />
    {/* Stopwatch top crown & side pusher */}
    <rect x="19.5" y="8" width="9" height="3.2" rx="1.6" fill="#B45309" />
    <path d="M24 11v3" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M33.2 15.8l2.5-2.5" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
    {/* Outer metallic chronometer ring */}
    <circle cx="24" cy="26.5" r="13" fill="url(#tk-mck-bezel)" />
    {/* Crisp white watch face */}
    <circle cx="24" cy="26.5" r="10.4" fill="#FFFFFF" />
    {/* Colored timed-sprint sector arc */}
    <path
      d="M24 18.6a7.9 7.9 0 0 1 7.6 5.7"
      stroke="#F59E0B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Cardinal tick marks */}
    <path
      d="M24 17.5v1.6M24 33.9v1.6M15 26.5h1.6M31.4 26.5H33"
      stroke="#CBD5E1"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Hands */}
    <path
      d="M24 20.5v6l4.4 2.5"
      stroke="#1E1B4B"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Center jewel pin */}
    <circle cx="24" cy="26.5" r="2" fill="#EA580C" stroke="#FFFFFF" strokeWidth="0.9" />
    {/* Quick focus spark */}
    <path
      d="M11.8 14.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z"
      fill="#F59E0B"
    />
  </svg>
);

/**
 * Studio-grade layered vector Organic Chemistry Lab Erlenmeyer Flask + Benzene Ring icon.
 */
export const ToolkitOrganicLabIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-org-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ECFEFF" />
        <stop offset="100%" stopColor="#CCFBF1" />
      </linearGradient>
      <linearGradient id="tk-org-liq" x1="11" y1="26" x2="31" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-org-bg)" stroke="#5EEAD4" strokeWidth="1.2" />
    {/* Ambient benzene hexagon motif in top-right */}
    <g opacity="0.88">
      <polygon
        points="35,9.5 39.8,12.2 39.8,17.8 35,20.5 30.2,17.8 30.2,12.2"
        fill="#FFFFFF"
        fillOpacity="0.85"
        stroke="#0891B2"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="35" cy="15" r="2.5" stroke="#0D9488" strokeWidth="1.2" strokeDasharray="2 1.4" />
    </g>
    {/* Erlenmeyer Flask glass body */}
    <path
      d="M16.5 11.5h9M18 11.5v7.6l-7.2 12.6A3.2 3.2 0 0 0 13.6 36.5h14.8a3.2 3.2 0 0 0 2.8-4.8L24 19.1v-7.6"
      fill="#FFFFFF"
      stroke="#0F766E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Luminous emerald-teal chemical solution with curved meniscus */}
    <path
      d="M14.1 27.6c2.6-1.3 4.8 1.2 7.2 0 2.3-1.1 4.4-.5 6.6.2l2.1 3.7a2.1 2.1 0 0 1-1.8 3.2H13.8a2.1 2.1 0 0 1-1.8-3.2l2.1-3.9Z"
      fill="url(#tk-org-liq)"
    />
    {/* Glass specular reflection streak */}
    <path
      d="M15.6 25.4l3-5.2"
      stroke="#CCFBF1"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Effervescent reaction bubbles */}
    <circle cx="18.6" cy="31.4" r="1.4" fill="#ECFDF5" />
    <circle cx="23.2" cy="30" r="1.1" fill="#A7F3D0" />
    <circle cx="20.4" cy="23.4" r="1.3" fill="#0EA5E9" />
    <circle cx="22.6" cy="19.6" r="1" fill="#10B981" />
  </svg>
);

/**
 * Studio-grade layered vector Biology Lab Compound Microscope + DNA Helix icon.
 */
export const ToolkitBioLabIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-bio-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ECFDF5" />
        <stop offset="100%" stopColor="#D1FAE5" />
      </linearGradient>
      <linearGradient id="tk-bio-beam" x1="18" y1="30" x2="18" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-bio-bg)" stroke="#6EE7B7" strokeWidth="1.2" />
    {/* Ambient DNA mini-helix motif in top-right */}
    <g opacity="0.9">
      <path d="M32 10.5c3.5 1.8-3.5 5 0 6.8s-3.5 5 0 6.8" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M37.5 10.5c-3.5 1.8 3.5 5 0 6.8s3.5 5 0 6.8" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="33" y1="13.8" x2="36.5" y2="13.8" stroke="#10B981" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="33" y1="17.3" x2="36.5" y2="17.3" stroke="#0EA5E9" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="33" y1="20.8" x2="36.5" y2="20.8" stroke="#10B981" strokeWidth="1.1" strokeLinecap="round" />
    </g>
    {/* Microscope condenser glow */}
    <polygon points="15.5,31.5 22.5,31.5 24,25 14,25" fill="url(#tk-bio-beam)" />
    {/* Microscope base */}
    <path d="M11 35.5h20a1.5 1.5 0 0 1 0 3H11a1.5 1.5 0 0 1 0-3Z" fill="#065F46" />
    {/* Curved microscope arm */}
    <path
      d="M25.5 35.5c3.4-3.4 3.6-10.6-1.2-15.4"
      stroke="#047857"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Specimen stage & glowing slide */}
    <line x1="12.5" y1="30.5" x2="25.5" y2="30.5" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="15.2" y="28.3" width="7.6" height="2" rx="0.8" fill="#10B981" />
    {/* Optical body tube + ocular + objective */}
    <g transform="rotate(-18 20 19)">
      <rect x="17.5" y="10.5" width="5" height="12.5" rx="1.6" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <rect x="16.5" y="9" width="7" height="2.4" rx="1" fill="#059669" />
      <rect x="18.6" y="23" width="2.8" height="3.2" rx="0.8" fill="#10B981" />
    </g>
    {/* Focus knob */}
    <circle cx="27.2" cy="28.8" r="2.6" fill="#FFFFFF" stroke="#047857" strokeWidth="1.5" />
    <circle cx="27.2" cy="28.8" r="1" fill="#10B981" />
  </svg>
);

/* ============================================================================
 * QUESTION PRACTICE ARENA — COLORFUL CUSTOM FLAT-VECTOR SVG ICONS
 * ============================================================================ */

interface PracticeToggleIconProps extends IllustrationProps {
  active?: boolean;
}

/**
 * Colorful flat-vector Stopwatch icon for Practice Timer pill.
 */
export const PracticeTimerIcon: React.FC<
  IllustrationProps & { tone?: 'normal' | 'warning' | 'urgent' }
> = ({ className = 'w-4 h-4', tone = 'normal' }) => {
  const fill =
    tone === 'urgent' ? '#FFE4E6' : tone === 'warning' ? '#FEF3C7' : '#EEF2FF';
  const stroke =
    tone === 'urgent' ? '#E11D48' : tone === 'warning' ? '#D97706' : '#4F46E5';
  const hand =
    tone === 'urgent' ? '#BE123C' : tone === 'warning' ? '#B45309' : '#1E1B5E';

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9.5 3h5M12 3v2.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M17.8 6.4l1.4-1.4" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="13.5" r="7.5" fill={fill} stroke={stroke} strokeWidth="1.8" />
      <path
        d="M12 9.5v4.2l2.8 1.6"
        stroke={hand}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13.5" r="1.2" fill={stroke} />
    </svg>
  );
};

/**
 * Colorful 4-tile Question Navigator Palette vector icon.
 */
export const PracticePaletteIcon: React.FC<IllustrationProps> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="2" fill="#4F46E5" />
    <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="2" fill="#10B981" />
    <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="2" fill="#F59E0B" />
    <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="2" fill="#F43F5E" />
  </svg>
);

/**
 * Colorful Bookmark Ribbon + Gold Star vector icon.
 */
export const PracticeBookmarkIcon: React.FC<PracticeToggleIconProps> = ({
  className = 'w-4 h-4',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M6.5 4.5A2 2 0 0 1 8.5 2.5h7a2 2 0 0 1 2 2v16.2a.7.7 0 0 1-1.12.56L12 18l-4.38 3.26a.7.7 0 0 1-1.12-.56V4.5Z"
      fill={active ? '#F59E0B' : '#FEF3C7'}
      stroke={active ? '#D97706' : '#D97706'}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="m12 6.8.95 1.92 2.12.31-1.54 1.5.36 2.11L12 11.64l-1.89 1 .36-2.11-1.54-1.5 2.12-.31L12 6.8Z"
      fill={active ? '#FFFFFF' : '#F59E0B'}
    />
  </svg>
);

/**
 * Colorful Mistake / Flag Difficult Notebook vector icon.
 */
export const PracticeMistakeIcon: React.FC<PracticeToggleIconProps> = ({
  className = 'w-4 h-4',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="4.5"
      y="3.5"
      width="14.5"
      height="17"
      rx="3"
      fill={active ? '#FFE4E6' : '#FFF1F2'}
      stroke={active ? '#E11D48' : '#F43F5E'}
      strokeWidth="1.65"
    />
    <rect x="4.5" y="3.5" width="3.8" height="17" rx="1.6" fill="#F43F5E" />
    <path
      d="M11.5 9.2l4 4m0-4-4 4"
      stroke={active ? '#BE123C' : '#E11D48'}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <rect x="19" y="7" width="2" height="3.2" rx="0.8" fill="#F59E0B" />
    <rect x="19" y="11.5" width="2" height="3.2" rx="0.8" fill="#4F46E5" />
  </svg>
);

/**
 * Colorful Sticky Note & Highlighter Whiteboard vector icon.
 */
export const PracticeNotePadIcon: React.FC<PracticeToggleIconProps> = ({
  className = 'w-4 h-4',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 4.5A2 2 0 0 1 7 2.5h10a2 2 0 0 1 2 2v11.2L14.7 20H7a2 2 0 0 1-2-2V4.5Z"
      fill={active ? '#DBEAFE' : '#EFF6FF'}
      stroke="#3B82F6"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path d="M14.5 20v-4.3h4.5L14.5 20Z" fill="#93C5FD" stroke="#3B82F6" strokeWidth="1.3" strokeLinejoin="round" />
    <rect x="8.2" y="6.8" width="7.6" height="2.4" rx="1.2" fill="#FACC15" />
    <path d="M8.5 12h7M8.5 15h4.2" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * Colorful Report Flag vector icon.
 */
export const PracticeReportIcon: React.FC<IllustrationProps> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6.5 4v16.5" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M6.5 4.5h10.2c.7 0 1.05.84.57 1.35L15 8.5l2.27 2.65c.48.51.13 1.35-.57 1.35H6.5v-8Z"
      fill="#FDE68A"
      stroke="#D97706"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Vibrant Emerald Check-Badge vector icon for Correct Answers (+4).
 */
export const PracticeCorrectBadgeIcon: React.FC<IllustrationProps> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#10B981" />
    <circle cx="12" cy="12" r="7.5" fill="#34D399" fillOpacity="0.35" />
    <path
      d="m8.2 12.2 2.5 2.6 5.2-5.4"
      stroke="#FFFFFF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Crisp Rose-Coral Cross-Badge vector icon for Wrong Answers (-1).
 */
export const PracticeWrongBadgeIcon: React.FC<IllustrationProps> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F43F5E" />
    <circle cx="12" cy="12" r="7.5" fill="#FB7185" fillOpacity="0.35" />
    <path
      d="m9 9 6 6m0-6-6 6"
      stroke="#FFFFFF"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Multi-layered Vibrant Amber/Coral Combo Streak Flame vector icon.
 */
export const PracticeStreakIcon: React.FC<IllustrationProps> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12.6 2.5c.6 3.2-1.8 4.9-2.2 7.2-.2 1.2.4 2.1 1.4 2.4 1.3.4 2.3-.7 2.5-2.1 2.4 1.8 3.9 4.2 3.9 6.8 0 3.7-2.9 6.2-6.4 6.2-3.6 0-6.3-2.6-6.3-6.2 0-3.5 2.4-6.3 4.8-9.3 1-1.3 1.9-3 2.3-5Z"
      fill="#F97316"
    />
    <path
      d="M12.2 11.4c1.6 1.3 2.7 3 2.7 5 0 2-1.5 3.6-3.3 3.6-1.9 0-3.2-1.4-3.2-3.4 0-1.9 1.5-3.4 3.8-5.2Z"
      fill="#FDE047"
    />
  </svg>
);

/**
 * Colorful Open NCERT Reference Book vector icon.
 */
export const PracticeNcertBookIcon: React.FC<IllustrationProps> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 6.2A2.2 2.2 0 0 1 5.7 4h4.5A2.8 2.8 0 0 1 13 6.8V19a2 2 0 0 0-2-2H5.5a2 2 0 0 1-2-2V6.2Z"
      fill="#EEF2FF"
      stroke="#4F46E5"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M20.5 6.2A2.2 2.2 0 0 0 18.3 4h-4.5A2.8 2.8 0 0 0 11 6.8V19a2 2 0 0 1 2-2h5.5a2 2 0 0 0 2-2V6.2Z"
      fill="#ECFDF5"
      stroke="#059669"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M6.2 8.2h2.8M6.2 11.2h2.8" stroke="#6366F1" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M15 8.2h2.8M15 11.2h2.8" stroke="#10B981" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/**
 * Joyful Colorful Trophy Celebration Illustration for Test Results Summary.
 */
export const PracticeTrophySummaryIcon: React.FC<IllustrationProps> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="26" fill="#EEF2FF" />
    {/* Sparkles */}
    <path
      d="M14 17l1.3 2.8 2.8 1.3-2.8 1.3L14 25.2l-1.3-2.8-2.8-1.3 2.8-1.3L14 17Z"
      fill="#10B981"
    />
    <path
      d="M50 15l1.1 2.2 2.2 1.1-2.2 1.1L50 21.6l-1.1-2.2-2.2-1.1 2.2-1.1L50 15Z"
      fill="#F59E0B"
    />
    <circle cx="51" cy="38" r="2.2" fill="#6366F1" />
    {/* Handles */}
    <path
      d="M21 21h-4.5a4.5 4.5 0 0 0 4.5 7.5M43 21h4.5a4.5 4.5 0 0 1-4.5 7.5"
      stroke="#D97706"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Trophy Cup */}
    <path
      d="M21 17h22v10.5c0 6.1-4.9 11-11 11s-11-4.9-11-11V17Z"
      fill="#FBBF24"
      stroke="#B45309"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Star on cup */}
    <path
      d="m32 21.8 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5 1.5-3Z"
      fill="#FFFBEB"
    />
    {/* Stem & Indigo Base */}
    <path d="M32 38.5V45" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
    <rect x="22" y="45" width="20" height="5.5" rx="2.75" fill="#1E1B5E" />
    <rect x="19" y="49.5" width="26" height="4" rx="2" fill="#4F46E5" />
  </svg>
);

/**
 * Botanical Herbarium & Archival Folio vector icon for Bio Master Vault.
 */
export const ToolkitBioVaultIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-bv-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF9E7" />
        <stop offset="100%" stopColor="#E6F4EA" />
      </linearGradient>
      <linearGradient id="tk-bv-cover" x1="11" y1="10" x2="35" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0F5132" />
        <stop offset="100%" stopColor="#065F46" />
      </linearGradient>
    </defs>
    {/* Warm botanical squircle */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-bv-bg)" stroke="#A7D7B8" strokeWidth="1.2" />
    {/* Archival ledger spine + cover */}
    <rect x="11" y="9.5" width="24" height="29" rx="4" fill="url(#tk-bv-cover)" />
    <rect x="14.5" y="12.5" width="17.5" height="23" rx="2.2" fill="#FCFBF7" />
    {/* Brass bookmark ribbon */}
    <path d="M27.5 9.5v8.8l2-1.5 2 1.5V9.5h-4Z" fill="#D97706" />
    {/* Botanical specimen leaf & ledger lines */}
    <path
      d="M25.5 18.5c-4.2 0-7.2 2.4-7.2 6.3 0 .4.1.8.1.8s.4.1.9.1c3.8 0 6.2-2.9 6.2-7.2Z"
      fill="#10B981"
      stroke="#047857"
      strokeWidth="1.1"
    />
    <path d="M18.2 25.8l4.1-4.1" stroke="#064E3B" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M17.5 29.3h11.5M17.5 32.3h8.2" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
    {/* Brass timeline seal */}
    <circle cx="34.5" cy="33.5" r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M34.5 31v2.6l1.8 1.1" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Mineral Crystal & Periodic Trends Folio vector icon for Inorganic Master Vault.
 */
export const ToolkitInorganicVaultIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-iv-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F0FDFA" />
        <stop offset="100%" stopColor="#FEF2F2" />
      </linearGradient>
      <linearGradient id="tk-iv-cover" x1="11" y1="10" x2="35" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0F766E" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
    </defs>
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-iv-bg)" stroke="#99F6E4" strokeWidth="1.2" />
    <rect x="11" y="9.5" width="24" height="29" rx="4" fill="url(#tk-iv-cover)" />
    <rect x="14.5" y="12.5" width="17.5" height="23" rx="2.2" fill="#F8FAFC" />
    {/* Periodic blocks grid */}
    <rect x="17" y="16" width="3.8" height="4.2" rx="0.8" fill="#0F766E" />
    <rect x="21.6" y="16" width="3.8" height="4.2" rx="0.8" fill="#334155" />
    <rect x="26.2" y="16" width="3.8" height="4.2" rx="0.8" fill="#B91C1C" />
    <rect x="17" y="21.2" width="3.8" height="4.2" rx="0.8" fill="#64748B" />
    <rect x="21.6" y="21.2" width="3.8" height="4.2" rx="0.8" fill="#0D9488" />
    <rect x="26.2" y="21.2" width="3.8" height="4.2" rx="0.8" fill="#475569" />
    {/* Trend arrow */}
    <path d="M17.5 31.2L21.5 28.4L24.5 29.8L29 26.8" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    {/* Exception seal */}
    <circle cx="34.5" cy="33.5" r="5.5" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M34.5 30.8v3.1M34.5 36.1h.01" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/**
 * Studio-grade layered vector Study Path (Winding Quest Nodes + Golden Trophy) icon.
 */
export const ToolkitStudyPathIcon: React.FC<IllustrationProps> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="tk-sp-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="100%" stopColor="#EEF2FF" />
      </linearGradient>
      <linearGradient id="tk-sp-path" x1="12" y1="36" x2="36" y2="12" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="55%" stopColor="#6366F1" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    {/* Squircle badge */}
    <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#tk-sp-bg)" stroke="#C7D2FE" strokeWidth="1.2" />
    {/* Winding Duolingo-style S-curve path */}
    <path
      d="M14 36.5C14 31 32 32 32 25.5C32 19.5 17 20.5 17 14.5C17 11.8 22.5 11.2 28.5 12"
      stroke="url(#tk-sp-path)"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeDasharray="0.1 0"
    />
    {/* Completed emerald milestone node (bottom-left) */}
    <circle cx="14.5" cy="35.5" r="4.3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.6" />
    <path
      d="M12.9 35.5l1.1 1.1 2.2-2.2"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Active indigo lesson node (mid-right) */}
    <circle cx="31.5" cy="25.5" r="4.8" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M30.4 23.6l3 1.9-3 1.9v-3.8Z" fill="#FFFFFF" />
    {/* Next node (upper-left) */}
    <circle cx="17.2" cy="14.8" r="3.4" fill="#FFFFFF" stroke="#6366F1" strokeWidth="1.7" />
    <circle cx="17.2" cy="14.8" r="1.2" fill="#6366F1" />
    {/* Golden Trophy Milestone at Summit (top-right) */}
    <g transform="translate(27, 7.5)">
      <path
        d="M3.5 2h8v4.2a4 4 0 0 1-8 0V2Z"
        fill="#FBBF24"
        stroke="#B45309"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M3.5 3.3H2a1.6 1.6 0 0 0 1.5 2.4M11.5 3.3H13a1.6 1.6 0 0 1-1.5 2.4" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7.5 10.2V12.2M5.2 12.5h4.6" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  </svg>
);



