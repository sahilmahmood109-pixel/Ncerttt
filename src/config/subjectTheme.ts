/**
 * Unified Color-Coded Subject Accent System across Know Your NCERT:
 * - Botany / Biology (Bio Lab / Bio Vault / LineWise): Emerald
 * - Zoology: Rose
 * - Chemistry: Sky (Inorganic = Sky, Organic = Teal)
 * - Physics: Indigo (with subtle Amber formula/highlight accent)
 */

export type SubjectAccentKey = 'biology' | 'botany' | 'zoology' | 'organic' | 'inorganic' | 'physics' | 'chemistry';

export interface UnifiedSubjectPalette {
  key: SubjectAccentKey;
  label: string;
  hex: string;
  dot: string;
  text: string;
  softBg: string;
  border: string;
  activeTab: string;
  bar: string;
  topAccent: string;
  ring: string;
}

export const UNIFIED_SUBJECT_PALETTE: Record<SubjectAccentKey, UnifiedSubjectPalette> = {
  biology: {
    key: 'biology',
    label: 'Biology',
    hex: '#10B981',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-400',
    softBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    border: 'border-emerald-300/80 dark:border-emerald-700/60',
    activeTab:
      'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white shadow-sm',
    bar: 'bg-emerald-500 dark:bg-emerald-400',
    topAccent: 'border-t-emerald-500 dark:border-t-emerald-400',
    ring: 'ring-emerald-400/50',
  },
  botany: {
    key: 'botany',
    label: 'Botany',
    hex: '#10B981',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-400',
    softBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    border: 'border-emerald-300/80 dark:border-emerald-700/60',
    activeTab:
      'bg-emerald-500 border-emerald-600 border-b-emerald-700 text-white shadow-sm',
    bar: 'bg-emerald-500 dark:bg-emerald-400',
    topAccent: 'border-t-emerald-500 dark:border-t-emerald-400',
    ring: 'ring-emerald-400/50',
  },
  zoology: {
    key: 'zoology',
    label: 'Zoology',
    hex: '#F43F5E',
    dot: 'bg-rose-500',
    text: 'text-rose-700 dark:text-rose-400',
    softBg: 'bg-rose-500/10 dark:bg-rose-500/15',
    border: 'border-rose-300/80 dark:border-rose-700/60',
    activeTab:
      'bg-rose-500 border-rose-600 border-b-rose-700 text-white shadow-sm',
    bar: 'bg-rose-500 dark:bg-rose-400',
    topAccent: 'border-t-rose-500 dark:border-t-rose-400',
    ring: 'ring-rose-400/50',
  },
  organic: {
    key: 'organic',
    label: 'Organic',
    hex: '#0D9488',
    dot: 'bg-teal-500',
    text: 'text-teal-700 dark:text-teal-400',
    softBg: 'bg-teal-500/10 dark:bg-teal-500/15',
    border: 'border-teal-300/80 dark:border-teal-700/60',
    activeTab:
      'bg-teal-600 border-teal-700 border-b-teal-800 text-white shadow-sm',
    bar: 'bg-teal-500 dark:bg-teal-400',
    topAccent: 'border-t-teal-500 dark:border-t-teal-400',
    ring: 'ring-teal-400/50',
  },
  inorganic: {
    key: 'inorganic',
    label: 'Inorganic',
    hex: '#0284C7',
    dot: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-400',
    softBg: 'bg-sky-500/10 dark:bg-sky-500/15',
    border: 'border-sky-300/80 dark:border-sky-700/60',
    activeTab:
      'bg-sky-600 border-sky-700 border-b-sky-800 text-white shadow-sm',
    bar: 'bg-sky-500 dark:bg-sky-400',
    topAccent: 'border-t-sky-500 dark:border-t-sky-400',
    ring: 'ring-sky-400/50',
  },
  chemistry: {
    key: 'chemistry',
    label: 'Chemistry',
    hex: '#0EA5E9',
    dot: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-400',
    softBg: 'bg-sky-500/10 dark:bg-sky-500/15',
    border: 'border-sky-300/80 dark:border-sky-700/60',
    activeTab:
      'bg-sky-500 border-sky-600 border-b-sky-700 text-white shadow-sm',
    bar: 'bg-sky-500 dark:bg-sky-400',
    topAccent: 'border-t-sky-500 dark:border-t-sky-400',
    ring: 'ring-sky-400/50',
  },
  physics: {
    key: 'physics',
    label: 'Physics',
    hex: '#6366F1',
    dot: 'bg-indigo-500',
    text: 'text-indigo-700 dark:text-indigo-400',
    softBg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
    border: 'border-indigo-300/80 dark:border-indigo-700/60',
    activeTab:
      'bg-indigo-600 border-indigo-700 border-b-indigo-800 text-white shadow-sm',
    bar: 'bg-gradient-to-r from-indigo-500 to-amber-500',
    topAccent: 'border-t-indigo-500 dark:border-t-indigo-400',
    ring: 'ring-indigo-400/50',
  },
};

export function resolveSubjectPalette(
  subject?: string | null,
  branch?: string | null
): UnifiedSubjectPalette {
  const s = (subject ?? '').toLowerCase();
  const b = (branch ?? '').toLowerCase();
  if (b.includes('inorganic')) return UNIFIED_SUBJECT_PALETTE.inorganic;
  if (b.includes('organic')) return UNIFIED_SUBJECT_PALETTE.organic;
  if (s === 'physics' || s.includes('phy')) return UNIFIED_SUBJECT_PALETTE.physics;
  if (s === 'inorganic') return UNIFIED_SUBJECT_PALETTE.inorganic;
  if (s === 'organic') return UNIFIED_SUBJECT_PALETTE.organic;
  if (s === 'chemistry' || s.includes('chem')) return UNIFIED_SUBJECT_PALETTE.chemistry;
  if (s === 'zoology' || s.includes('zoo')) return UNIFIED_SUBJECT_PALETTE.zoology;
  if (s === 'botany' || s.includes('bot')) return UNIFIED_SUBJECT_PALETTE.botany;
  return UNIFIED_SUBJECT_PALETTE.biology;
}
