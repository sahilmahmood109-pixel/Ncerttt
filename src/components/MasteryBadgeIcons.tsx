import React from 'react';

export type MasteryBadgeIconId =
  | 'ncert-initiate'
  | 'ncert-scholar'
  | 'pcb-titan'
  | 'air-legend'
  | 'relentless-habit'
  | 'monk-discipline'
  | 'unbroken-chain'
  | 'furnace-streak'
  | 'surgical-precision'
  | 'neet-sniper'
  | 'mistake-slayer'
  | 'centurion-marathon';

interface MasteryBadgeSvgProps {
  id: MasteryBadgeIconId;
  unlocked: boolean;
  className?: string;
}

/**
 * 12 bespoke animated SVG medal emblems for Hardcore Mastery Badges.
 * Unlocked badges showcase full gemstone/metallic gradients + GPU-only SVG animations;
 * locked badges render in a refined muted slate silhouette until earned.
 */
export const MasteryBadgeSvg: React.FC<MasteryBadgeSvgProps> = React.memo(
  ({ id, unlocked, className = 'w-12 h-12' }) => {
    const dimStyle = unlocked
      ? undefined
      : ({ filter: 'grayscale(0.92) opacity(0.55)' } as React.CSSProperties);

    switch (id) {
      case 'ncert-initiate':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-init-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ECFDF5" />
                <stop offset="100%" stopColor="#A7F3D0" />
              </linearGradient>
              <linearGradient id="mb-init-gem" x1="16" y1="12" x2="32" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-init-bg)" stroke="#10B981" strokeWidth="1.5" />
            <circle
              cx="24"
              cy="24"
              r="16.5"
              stroke="#10B981"
              strokeWidth="1.2"
              strokeDasharray="3.5 3"
              className={unlocked ? 'kyn-badge-orbit' : undefined}
            />
            <g className={unlocked ? 'kyn-badge-float' : undefined}>
              <path
                d="M24 11l4.2 8.8L37 24l-8.8 4.2L24 37l-4.2-8.8L11 24l8.8-4.2L24 11Z"
                fill="url(#mb-init-gem)"
                stroke="#047857"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M24 15.5l2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3-6.3-2.2 6.3-2.2 2.2-6.3Z" fill="#D1FAE5" />
            </g>
            <circle cx="14" cy="14" r="1.8" fill="#10B981" className={unlocked ? 'kyn-badge-spark' : undefined} />
            <circle cx="34.5" cy="34" r="1.5" fill="#F59E0B" className={unlocked ? 'kyn-badge-spark-delay' : undefined} />
          </svg>
        );

      case 'ncert-scholar':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-sch-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EFF6FF" />
                <stop offset="100%" stopColor="#BFDBFE" />
              </linearGradient>
              <linearGradient id="mb-sch-seal" x1="20" y1="10" x2="28" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="40" height="40" rx="13" fill="url(#mb-sch-bg)" stroke="#3B82F6" strokeWidth="1.5" />
            <g className={unlocked ? 'kyn-badge-float' : undefined}>
              {/* Open NCERT Codex */}
              <path
                d="M11 20.5A2.5 2.5 0 0 1 13.5 18H21a3 3 0 0 1 3 3v14a2.5 2.5 0 0 0-2.5-2.5h-8A2.5 2.5 0 0 1 11 30v-9.5Z"
                fill="#FFFFFF"
                stroke="#2563EB"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M37 20.5A2.5 2.5 0 0 0 34.5 18H27a3 3 0 0 0-3 3v14a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 0 37 30v-9.5Z"
                fill="#FFFFFF"
                stroke="#1D4ED8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M14.5 22.5h5.5M14.5 26.2h5.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M28 22.5h5.5M28 26.2h4" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            {/* Floating scholar star crest above book */}
            <g className={unlocked ? 'kyn-badge-spark' : undefined}>
              <circle cx="24" cy="12.5" r="4.3" fill="url(#mb-sch-seal)" stroke="#FFFFFF" strokeWidth="1.2" />
              <path d="m22.2 12.6 1.2 1.2 2.5-2.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        );

      case 'pcb-titan':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-tit-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id="mb-tit-crown" x1="12" y1="15" x2="36" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <polygon
              points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
              fill="url(#mb-tit-bg)"
              stroke="#D97706"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <g className={unlocked ? 'kyn-badge-float' : undefined}>
              <path
                d="M12.5 30.5 10.5 18l7.3 5.2L24 14l6.2 9.2 7.3-5.2-2 12.5h-23Z"
                fill="url(#mb-tit-crown)"
                stroke="#92400E"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect x="12.5" y="31.5" width="23" height="3.8" rx="1.8" fill="#B45309" />
              {/* Center ruby jewel */}
              <polygon
                points="24,22 26.8,25.5 24,29 21.2,25.5"
                fill="#F43F5E"
                stroke="#FFFBEB"
                strokeWidth="1"
                className={unlocked ? 'kyn-badge-pulse' : undefined}
              />
            </g>
            <circle cx="24" cy="11.5" r="1.9" fill="#F59E0B" className={unlocked ? 'kyn-badge-spark' : undefined} />
            <circle cx="10.5" cy="15.5" r="1.4" fill="#FBBF24" className={unlocked ? 'kyn-badge-spark-delay' : undefined} />
            <circle cx="37.5" cy="15.5" r="1.4" fill="#FBBF24" className={unlocked ? 'kyn-badge-spark-delay' : undefined} />
          </svg>
        );

      case 'air-legend':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-air-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="55%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <linearGradient id="mb-air-dia" x1="15" y1="13" x2="33" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-air-bg)" stroke="#C084FC" strokeWidth="1.6" />
            {/* Orbiting celestial halo */}
            <circle
              cx="24"
              cy="24"
              r="16.8"
              stroke="#E9D5FF"
              strokeOpacity="0.65"
              strokeWidth="1.3"
              strokeDasharray="6 4"
              className={unlocked ? 'kyn-badge-orbit' : undefined}
            />
            <g className={unlocked ? 'kyn-badge-float' : undefined}>
              {/* Faceted Mythic Diamond */}
              <polygon
                points="24,11 34,20 24,37 14,20"
                fill="url(#mb-air-dia)"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M14 20h20M24 11l-4 9 4 17 4-17-4-9Z" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" />
            </g>
            {/* Orbiting mythic stars */}
            <path
              d="M12 12l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2Z"
              fill="#FDE047"
              className={unlocked ? 'kyn-badge-spark' : undefined}
            />
            <path
              d="M36.5 31l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8.8-1.8Z"
              fill="#38BDF8"
              className={unlocked ? 'kyn-badge-spark-delay' : undefined}
            />
          </svg>
        );

      case 'relentless-habit':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-hab-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF7ED" />
                <stop offset="100%" stopColor="#FED7AA" />
              </linearGradient>
              <linearGradient id="mb-hab-flame" x1="24" y1="10" x2="24" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="60%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-hab-bg)" stroke="#F97316" strokeWidth="1.5" />
            <g className={unlocked ? 'kyn-badge-flame' : undefined}>
              <path
                d="M25.2 10.2c1 4.8-2.8 7.5-3.4 10.8-.3 1.8.7 3.2 2.2 3.6 2 .5 3.5-1.1 3.8-3.1 3.7 2.8 6 6.4 6 10.3 0 5.5-4.3 9.2-9.8 9.2-5.4 0-9.6-4-9.6-9.2 0-5.4 3.7-9.6 7.3-14.2 1.5-2 2.8-4.5 3.5-7.4Z"
                fill="url(#mb-hab-flame)"
              />
              <path
                d="M24.6 22.8c2.4 2 4.1 4.6 4.1 7.6 0 3.1-2.3 5.5-5.1 5.5-2.9 0-4.9-2.2-4.9-5.2 0-2.9 2.3-5.2 5.9-7.9Z"
                fill="#FDE047"
              />
            </g>
            <circle cx="16.5" cy="14.5" r="1.6" fill="#F97316" className={unlocked ? 'kyn-badge-ember' : undefined} />
            <circle cx="32.5" cy="16.5" r="1.4" fill="#F59E0B" className={unlocked ? 'kyn-badge-ember-delay' : undefined} />
          </svg>
        );

      case 'monk-discipline':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-mnk-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ECFEFF" />
                <stop offset="100%" stopColor="#A5F3FC" />
              </linearGradient>
              <linearGradient id="mb-mnk-top" x1="12" y1="12" x2="36" y2="19" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0891B2" />
                <stop offset="100%" stopColor="#0E7490" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="40" height="40" rx="13" fill="url(#mb-mnk-bg)" stroke="#06B6D4" strokeWidth="1.5" />
            <rect x="11.5" y="13.5" width="25" height="23.5" rx="4" fill="#FFFFFF" stroke="#0891B2" strokeWidth="1.6" />
            <path d="M11.5 17.5a4 4 0 0 1 4-4h17a4 4 0 0 1 4 4v2.3h-25v-2.3Z" fill="url(#mb-mnk-top)" />
            <path d="M18 10.5v5M30 10.5v5" stroke="#0E7490" strokeWidth="2.2" strokeLinecap="round" />
            {/* Animated discipline seal */}
            <g className={unlocked ? 'kyn-badge-pulse' : undefined}>
              <circle cx="24" cy="28.2" r="5.8" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="1.6" />
              <path d="m21.3 28.3 1.9 2 3.8-4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        );

      case 'unbroken-chain':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-chn-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEFCE8" />
                <stop offset="100%" stopColor="#FDE047" />
              </linearGradient>
              <linearGradient id="mb-chn-bolt" x1="18" y1="10" x2="30" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            <polygon
              points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
              fill="url(#mb-chn-bg)"
              stroke="#EAB308"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle
              cx="24"
              cy="24"
              r="14.5"
              stroke="#F59E0B"
              strokeWidth="1.3"
              strokeDasharray="5 3"
              className={unlocked ? 'kyn-badge-orbit' : undefined}
            />
            <g className={unlocked ? 'kyn-badge-bolt' : undefined}>
              <path
                d="M26.2 10.5 15.5 25.5h7.6L21.4 37.5l11.4-15.2h-7.8l1.2-11.8Z"
                fill="url(#mb-chn-bolt)"
                stroke="#92400E"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        );

      case 'furnace-streak':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-fur-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#450A0A" />
                <stop offset="55%" stopColor="#9A3412" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
              <linearGradient id="mb-fur-core" x1="24" y1="13" x2="24" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="65%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-fur-bg)" stroke="#FB923C" strokeWidth="1.6" />
            {/* Counter-rotating solar forge ring */}
            <circle
              cx="24"
              cy="24"
              r="16.5"
              stroke="#FDE047"
              strokeWidth="1.6"
              strokeDasharray="7 4"
              className={unlocked ? 'kyn-badge-orbit' : undefined}
            />
            <g className={unlocked ? 'kyn-badge-flame' : undefined}>
              <path
                d="M24 11.5c2.2 4.2 7.5 6.8 7.5 13.3 0 4.8-3.4 8.7-7.5 8.7s-7.5-3.9-7.5-8.7c0-6.5 5.3-9.1 7.5-13.3Z"
                fill="url(#mb-fur-core)"
                stroke="#FFF7ED"
                strokeWidth="1.2"
              />
              <circle cx="24" cy="26.5" r="3.4" fill="#FFFFFF" />
            </g>
            <circle cx="15" cy="15" r="1.4" fill="#FDE047" className={unlocked ? 'kyn-badge-ember' : undefined} />
            <circle cx="33" cy="14" r="1.5" fill="#FDBA74" className={unlocked ? 'kyn-badge-ember-delay' : undefined} />
          </svg>
        );

      case 'surgical-precision':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-pre-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0FDF4" />
                <stop offset="100%" stopColor="#BBF7D0" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-pre-bg)" stroke="#16A34A" strokeWidth="1.5" />
            {/* Rotating radar crosshair */}
            <g className={unlocked ? 'kyn-badge-orbit' : undefined}>
              <circle cx="24" cy="24" r="14.5" stroke="#16A34A" strokeWidth="1.6" strokeDasharray="9 5" />
              <path d="M24 7.5v4.5M24 36v4.5M7.5 24H12M36 24h4.5" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <circle cx="24" cy="24" r="8.5" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.8" />
            <circle
              cx="24"
              cy="24"
              r="3.8"
              fill="#EF4444"
              className={unlocked ? 'kyn-badge-pulse' : undefined}
            />
          </svg>
        );

      case 'neet-sniper':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-snp-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="50%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <linearGradient id="mb-snp-prism" x1="15" y1="13" x2="33" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <polygon
              points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
              fill="url(#mb-snp-bg)"
              stroke="#38BDF8"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <g className={unlocked ? 'kyn-badge-orbit' : undefined}>
              <circle cx="24" cy="24" r="14" stroke="#7DD3FC" strokeWidth="1.3" strokeDasharray="4 4" />
            </g>
            <g className={unlocked ? 'kyn-badge-pulse' : undefined}>
              <polygon
                points="24,13 33.5,24 24,35 14.5,24"
                fill="url(#mb-snp-prism)"
                fillOpacity="0.28"
                stroke="#E0F2FE"
                strokeWidth="1.6"
              />
              <circle cx="24" cy="24" r="3.4" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.2" />
            </g>
            <path d="M24 10v5M24 33v5M10 24h5M33 24h5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );

      case 'mistake-slayer':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-sly-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF2F8" />
                <stop offset="100%" stopColor="#FBCFE8" />
              </linearGradient>
              <linearGradient id="mb-sly-shield" x1="14" y1="10" x2="34" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#9D174D" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="40" height="40" rx="13" fill="url(#mb-sly-bg)" stroke="#F472B6" strokeWidth="1.5" />
            <g className={unlocked ? 'kyn-badge-float' : undefined}>
              <path
                d="M24 10.5 35.5 15v9.8c0 6.8-4.7 11.4-11.5 13.7-6.8-2.3-11.5-6.9-11.5-13.7V15L24 10.5Z"
                fill="url(#mb-sly-shield)"
                stroke="#831843"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="m18.8 24.4 3.5 3.6 7.2-7.5"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <circle cx="13" cy="13" r="1.5" fill="#F43F5E" className={unlocked ? 'kyn-badge-spark' : undefined} />
            <circle cx="35.5" cy="34.5" r="1.6" fill="#F59E0B" className={unlocked ? 'kyn-badge-spark-delay' : undefined} />
          </svg>
        );

      case 'centurion-marathon':
        return (
          <svg viewBox="0 0 48 48" fill="none" className={className} style={dimStyle} aria-hidden="true">
            <defs>
              <linearGradient id="mb-mar-bg" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EEF2FF" />
                <stop offset="100%" stopColor="#C7D2FE" />
              </linearGradient>
              <linearGradient id="mb-mar-ring" x1="12" y1="14" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4338CA" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r="21" fill="url(#mb-mar-bg)" stroke="#6366F1" strokeWidth="1.5" />
            <rect x="20" y="8.5" width="8" height="3" rx="1.5" fill="#4338CA" />
            <circle cx="24" cy="26" r="12.5" fill="url(#mb-mar-ring)" />
            <circle cx="24" cy="26" r="9.8" fill="#FFFFFF" />
            {/* Animated sweeping chronometer needle */}
            <g className={unlocked ? 'kyn-badge-needle' : undefined}>
              <path d="M24 26V18.2" stroke="#4F46E5" strokeWidth="2.1" strokeLinecap="round" />
            </g>
            <path d="M24 26l4.2 2.4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <circle cx="24" cy="26" r="2" fill="#1E1B4B" />
            <path d="M12.5 14l2.5 2M35.5 14l-2.5 2" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
    }
  }
);
