import { SubjectId } from '../types/ncert';

const SPEED_STORAGE_KEY = 'know-your-ncert-speed-analytics-v1';

export interface SubjectSpeedEntry {
  totalSec: number;
  count: number;
}

export type SpeedAnalyticsState = Record<SubjectId, SubjectSpeedEntry>;

export const NEET_TARGET_SEC_PER_QUESTION: Record<SubjectId, number> = {
  botany: 30,
  zoology: 30,
  chemistry: 50,
  physics: 75,
};

const EMPTY_SPEED_STATE: SpeedAnalyticsState = {
  zoology: { totalSec: 0, count: 0 },
  botany: { totalSec: 0, count: 0 },
  chemistry: { totalSec: 0, count: 0 },
  physics: { totalSec: 0, count: 0 },
};

export function loadSpeedAnalytics(): SpeedAnalyticsState {
  try {
    const raw = localStorage.getItem(SPEED_STORAGE_KEY);
    if (!raw) return { ...EMPTY_SPEED_STATE };
    const parsed = JSON.parse(raw) as Partial<SpeedAnalyticsState>;
    return {
      zoology: parsed.zoology ?? { totalSec: 0, count: 0 },
      botany: parsed.botany ?? { totalSec: 0, count: 0 },
      chemistry: parsed.chemistry ?? { totalSec: 0, count: 0 },
      physics: parsed.physics ?? { totalSec: 0, count: 0 },
    };
  } catch {
    return { ...EMPTY_SPEED_STATE };
  }
}

/**
 * Records how long a student spent answering a single question (clamped 2s..240s
 * so idle tabs or accidental double-clicks do not distort subject pace).
 */
export function recordQuestionSpeed(subject: SubjectId, durationSec: number): void {
  if (!Number.isFinite(durationSec)) return;
  const clamped = Math.min(240, Math.max(2, Math.round(durationSec)));
  const current = loadSpeedAnalytics();
  const prev = current[subject] ?? { totalSec: 0, count: 0 };
  const next: SpeedAnalyticsState = {
    ...current,
    [subject]: {
      totalSec: prev.totalSec + clamped,
      count: prev.count + 1,
    },
  };
  try {
    localStorage.setItem(SPEED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export function clearSpeedAnalytics(): void {
  try {
    localStorage.removeItem(SPEED_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export interface NeetRankPrediction {
  projectedScore: number;
  rankBand: string;
  percentileBand: string;
  collegeTier: string;
  tone: 'emerald' | 'sky' | 'amber' | 'rose';
}

/**
 * Maps a projected NEET UG score (/720) to a realistic All-India Rank & Percentile band
 * based on recent NEET-UG 24L+ candidate score distributions.
 */
export function predictNeetRankBand(projectedScore720: number): NeetRankPrediction {
  const s = Math.max(0, Math.min(720, Math.round(projectedScore720)));
  if (s >= 705) {
    return {
      projectedScore: s,
      rankBand: 'AIR 1 – 1,200',
      percentileBand: '99.95%+',
      collegeTier: 'AIIMS Delhi / Top Central Institutes',
      tone: 'emerald',
    };
  }
  if (s >= 680) {
    return {
      projectedScore: s,
      rankBand: 'AIR 1,200 – 8,500',
      percentileBand: '99.65% – 99.94%',
      collegeTier: 'AIIMS / Top Govt Medical Colleges',
      tone: 'emerald',
    };
  }
  if (s >= 650) {
    return {
      projectedScore: s,
      rankBand: 'AIR 8,500 – 26,000',
      percentileBand: '98.9% – 99.6%',
      collegeTier: 'All-India Quota Govt MBBS Range',
      tone: 'emerald',
    };
  }
  if (s >= 610) {
    return {
      projectedScore: s,
      rankBand: 'AIR 26,000 – 65,000',
      percentileBand: '97.2% – 98.8%',
      collegeTier: 'State Quota Govt MBBS Borderline',
      tone: 'sky',
    };
  }
  if (s >= 550) {
    return {
      projectedScore: s,
      rankBand: 'AIR 65,000 – 1,40,000',
      percentileBand: '94.0% – 97.1%',
      collegeTier: 'Push NCERT Accuracy +60 Marks for Govt Seat',
      tone: 'amber',
    };
  }
  if (s >= 450) {
    return {
      projectedScore: s,
      rankBand: 'AIR 1,40,000 – 3,00,000',
      percentileBand: '87% – 93.9%',
      collegeTier: 'Build Bio + Chem NCERT Mastery First',
      tone: 'amber',
    };
  }
  return {
    projectedScore: s,
    rankBand: 'AIR 3,00,000+',
    percentileBand: '< 87%',
    collegeTier: 'Focus on Daily 50 NCERT Liners & Mistakes',
    tone: 'rose',
  };
}
