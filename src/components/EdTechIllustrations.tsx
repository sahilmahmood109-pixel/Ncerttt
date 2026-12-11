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
 * Multi-color flat-vector NCERT Short Notes Sheet icon.
 */
export const ToolkitNotesIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="7" y="5" width="22" height="26" rx="4" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
    <rect x="11" y="10.5" width="14" height="3.2" rx="1.6" fill="#FDE047" />
    <path d="M11 18h14M11 22.5h10" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Multi-color flat-vector Tap to Reveal Lens icon.
 */
export const ToolkitRevealIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="5" y="8" width="26" height="20" rx="5" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
    <path
      d="M9.5 18c2-3.6 5-5.5 8.5-5.5s6.5 1.9 8.5 5.5c-2 3.6-5 5.5-8.5 5.5s-6.5-1.9-8.5-5.5Z"
      fill="#A7F3D0"
      stroke="#059669"
      strokeWidth="1.6"
    />
    <circle cx="18" cy="18" r="2.8" fill="#047857" />
  </svg>
);

/**
 * Multi-color flat-vector 37-Year PYQ Verified Archive icon.
 */
export const ToolkitPyqIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="6" width="24" height="24" rx="5" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.6" />
    <circle cx="18" cy="18" r="7" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.6" />
    <path d="m14.8 18.2 2.2 2.2 4.4-4.6" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Multi-color flat-vector Custom Mock Timed Exam icon.
 */
export const ToolkitMockIcon: React.FC<IllustrationProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <circle cx="18" cy="19.5" r="10.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
    <path d="M15 6h6M18 6v3" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18 14.5v5l3.5 2" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

