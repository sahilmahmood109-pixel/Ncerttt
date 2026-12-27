export type NeetTargetYear = 2026 | 2027 | 2028;

export interface NeetExamDateConfig {
  year: NeetTargetYear;
  /** 0-indexed JS month (4 = May) */
  month: number;
  day: number;
  confirmed: boolean;
}

/**
 * Single source of truth for NEET UG exam dates by target year.
 * Update `day` and set `confirmed: true` once NTA announces the official date.
 */
export const NEET_EXAM_DATES: Record<NeetTargetYear, NeetExamDateConfig> = {
  2026: { year: 2026, month: 4, day: 3, confirmed: false },
  2027: { year: 2027, month: 4, day: 2, confirmed: false },
  2028: { year: 2028, month: 4, day: 7, confirmed: false },
};

export function getDefaultUpcomingNeetYear(now = new Date()): NeetTargetYear {
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const years: NeetTargetYear[] = [2026, 2027, 2028];
  for (const yr of years) {
    const cfg = NEET_EXAM_DATES[yr];
    const dt = new Date(cfg.year, cfg.month, cfg.day);
    if (dt.getTime() >= todayMidnight.getTime()) {
      return yr;
    }
  }
  return 2028;
}

export function getNeetCountdownForYear(
  year: number,
  now = new Date()
): { daysLeft: number; dateLabel: string; isTentative: boolean } {
  const cfg =
    NEET_EXAM_DATES[year as NeetTargetYear] ?? {
      year,
      month: 4,
      day: 1 + ((7 - new Date(year, 4, 1).getDay()) % 7),
      confirmed: false,
    };
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDate = new Date(cfg.year, cfg.month, cfg.day);
  const diffDays = Math.max(
    0,
    Math.round(
      (targetDate.getTime() - todayMidnight.getTime()) / (24 * 60 * 60 * 1000)
    )
  );
  const rawDate = targetDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const isTentative = !cfg.confirmed;
  const dateLabel = isTentative ? `${rawDate} (Tentative)` : rawDate;
  return { daysLeft: diffDays, dateLabel, isTentative };
}
