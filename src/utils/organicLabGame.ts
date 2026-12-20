import {
  ORGANIC_CONVERSION_CARDS,
  type OrganicConversionTopicId,
  type TapRevealCard,
} from '../data/tapReveal';

export type SlotStatus = 'mastered' | 'revise';

export interface OrganicUnitTheme {
  id: OrganicConversionTopicId;
  unitNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  /** Chunky Duolingo-style 3D header / node palette (light + dark safe) */
  bannerBg: string;
  bannerBorder: string;
  nodeBg: string;
  nodeLip: string;
  nodeText: string;
  accentText: string;
  softBg: string;
  softBorder: string;
  progressBar: string;
}

export const ORGANIC_UNITS: OrganicUnitTheme[] = [
  {
    id: 'haloalkanes',
    unitNumber: 1,
    title: 'Haloalkanes & Haloarenes',
    shortTitle: 'Haloalkanes',
    subtitle: 'Substitution, elimination & Grignard basics',
    bannerBg: 'bg-emerald-500 dark:bg-emerald-600',
    bannerBorder: 'border-emerald-600 dark:border-emerald-800',
    nodeBg: 'bg-emerald-500 hover:bg-emerald-400',
    nodeLip: 'border-b-emerald-700',
    nodeText: 'text-white',
    accentText: 'text-emerald-700 dark:text-emerald-400',
    softBg: 'bg-emerald-50 dark:bg-emerald-950/35',
    softBorder: 'border-emerald-200 dark:border-emerald-800/70',
    progressBar: 'bg-emerald-500',
  },
  {
    id: 'alcohols',
    unitNumber: 2,
    title: 'Alcohols, Phenols & Ethers',
    shortTitle: 'Alcohols & Ethers',
    subtitle: 'Oxidation, dehydration, Reimer-Tiemann & Kolbe',
    bannerBg: 'bg-sky-500 dark:bg-sky-600',
    bannerBorder: 'border-sky-600 dark:border-sky-800',
    nodeBg: 'bg-sky-500 hover:bg-sky-400',
    nodeLip: 'border-b-sky-700',
    nodeText: 'text-white',
    accentText: 'text-sky-700 dark:text-sky-400',
    softBg: 'bg-sky-50 dark:bg-sky-950/35',
    softBorder: 'border-sky-200 dark:border-sky-800/70',
    progressBar: 'bg-sky-500',
  },
  {
    id: 'aldehydes',
    unitNumber: 3,
    title: 'Carbonyls & Carboxylic Acids',
    shortTitle: 'Carbonyls & Acids',
    subtitle: 'Aldol, Cannizzaro, Tollens & named conversions',
    bannerBg: 'bg-violet-500 dark:bg-violet-600',
    bannerBorder: 'border-violet-600 dark:border-violet-800',
    nodeBg: 'bg-violet-500 hover:bg-violet-400',
    nodeLip: 'border-b-violet-700',
    nodeText: 'text-white',
    accentText: 'text-violet-700 dark:text-violet-400',
    softBg: 'bg-violet-50 dark:bg-violet-950/35',
    softBorder: 'border-violet-200 dark:border-violet-800/70',
    progressBar: 'bg-violet-500',
  },
  {
    id: 'amines',
    unitNumber: 4,
    title: 'Amines & Diazonium Salts',
    shortTitle: 'Amines',
    subtitle: 'Hoffmann, Gabriel, Sandmeyer & coupling reactions',
    bannerBg: 'bg-amber-500 dark:bg-amber-600',
    bannerBorder: 'border-amber-600 dark:border-amber-800',
    nodeBg: 'bg-amber-500 hover:bg-amber-400',
    nodeLip: 'border-b-amber-700',
    nodeText: 'text-white',
    accentText: 'text-amber-700 dark:text-amber-400',
    softBg: 'bg-amber-50 dark:bg-amber-950/35',
    softBorder: 'border-amber-200 dark:border-amber-800/70',
    progressBar: 'bg-amber-500',
  },
  {
    id: 'hydrocarbons',
    unitNumber: 5,
    title: 'Hydrocarbons',
    shortTitle: 'Hydrocarbons',
    subtitle: 'Alkanes, alkenes, alkynes & benzene directives',
    bannerBg: 'bg-rose-500 dark:bg-rose-600',
    bannerBorder: 'border-rose-600 dark:border-rose-800',
    nodeBg: 'bg-rose-500 hover:bg-rose-400',
    nodeLip: 'border-b-rose-700',
    nodeText: 'text-white',
    accentText: 'text-rose-700 dark:text-rose-400',
    softBg: 'bg-rose-50 dark:bg-rose-950/35',
    softBorder: 'border-rose-200 dark:border-rose-800/70',
    progressBar: 'bg-rose-500',
  },
];

export const UNIT_THEME_MAP: Record<OrganicConversionTopicId, OrganicUnitTheme> = Object.fromEntries(
  ORGANIC_UNITS.map((u) => [u.id, u])
) as Record<OrganicConversionTopicId, OrganicUnitTheme>;

export interface OrganicPathNode {
  id: string;
  kind: 'lesson' | 'chest';
  unitId: OrganicConversionTopicId;
  unitNumber: number;
  lessonNumber: number;
  title: string;
  cards: TapRevealCard[];
  blankRange: string;
  rewardGems: number;
  /** Preceding lesson node id needed to unlock chest */
  requiresLessonId?: string;
}

const LESSON_CHUNK_SIZE = 6;

function computeBlankRange(cards: TapRevealCard[]): string {
  if (cards.length === 0) return '';
  const allNums = cards.flatMap((c) => c.answers.map((a) => a.num)).sort((a, b) => a - b);
  if (allNums.length === 1) return `(${allNums[0]})`;
  return `(${allNums[0]})–(${allNums[allNums.length - 1]})`;
}

export interface OrganicUnitPath {
  unit: OrganicUnitTheme;
  nodes: OrganicPathNode[];
  lessonNodes: OrganicPathNode[];
  totalCards: number;
  totalBlanks: number;
}

/** Pre-built Duolingo-style Unit skill paths from the 220 real NCERT conversion cards */
export const ORGANIC_UNIT_PATHS: OrganicUnitPath[] = ORGANIC_UNITS.map((unit) => {
  const unitCards = ORGANIC_CONVERSION_CARDS.filter((c) => c.topicId === unit.id);
  const nodes: OrganicPathNode[] = [];
  const lessonNodes: OrganicPathNode[] = [];

  let lessonCounter = 0;
  for (let i = 0; i < unitCards.length; i += LESSON_CHUNK_SIZE) {
    lessonCounter += 1;
    const chunk = unitCards.slice(i, i + LESSON_CHUNK_SIZE);
    const lessonId = `${unit.id}-l${lessonCounter}`;
    const firstTitle = chunk[0]?.title ?? unit.shortTitle;
    const shortTitle =
      firstTitle.length > 26 ? `${firstTitle.slice(0, 24).trimEnd()}…` : firstTitle;

    const lessonNode: OrganicPathNode = {
      id: lessonId,
      kind: 'lesson',
      unitId: unit.id,
      unitNumber: unit.unitNumber,
      lessonNumber: lessonCounter,
      title: `Lesson ${lessonCounter}: ${shortTitle}`,
      cards: chunk,
      blankRange: computeBlankRange(chunk),
      rewardGems: 10,
    };
    nodes.push(lessonNode);
    lessonNodes.push(lessonNode);

    // Drop a Reward Gem Chest after every 3rd lesson inside each unit
    if (lessonCounter % 3 === 0 && i + LESSON_CHUNK_SIZE < unitCards.length) {
      nodes.push({
        id: `${unit.id}-chest-${Math.floor(lessonCounter / 3)}`,
        kind: 'chest',
        unitId: unit.id,
        unitNumber: unit.unitNumber,
        lessonNumber: lessonCounter,
        title: 'Bonus Gem Chest',
        cards: [],
        blankRange: '',
        rewardGems: 25,
        requiresLessonId: lessonId,
      });
    }
  }

  // Always add a Unit Completion Trophy Chest after the final lesson of every unit
  if (lessonNodes.length > 0) {
    const lastLesson = lessonNodes[lessonNodes.length - 1];
    nodes.push({
      id: `${unit.id}-chest-final`,
      kind: 'chest',
      unitId: unit.id,
      unitNumber: unit.unitNumber,
      lessonNumber: lessonNodes.length,
      title: `${unit.shortTitle} Chest`,
      cards: [],
      blankRange: '',
      rewardGems: 35,
      requiresLessonId: lastLesson.id,
    });
  }

  const totalBlanks = unitCards.reduce((sum, c) => sum + c.answers.length, 0);
  return {
    unit,
    nodes,
    lessonNodes,
    totalCards: unitCards.length,
    totalBlanks,
  };
});

export const MAX_HEARTS = 5;
export const HEART_REFILL_COST = 30;
export const STREAK_FREEZE_COST = 50;
export const XP_PER_LEVEL = 150;
export const DAILY_GOAL_OPTIONS = [30, 50, 100, 150] as const;

export const LEGACY_STORAGE_KEY = 'ncert_organic_lab_progress_v1';
export const GAME_STORAGE_KEY = 'ncert_organic_lab_duo_v1';

export interface OrganicGameState {
  slotStatus: Record<number, SlotStatus>;
  lastCardId?: string;
  xp: number;
  gems: number;
  hearts: number;
  streak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  streakFreezes: number;
  dailyGoalXp: number;
  todayDate: string;
  todayXp: number;
  todayLessons: number;
  todayMastered: number;
  claimedQuests: string[];
  lessonStars: Record<string, number>;
  claimedChests: Record<string, boolean>;
  perfectLessons: number;
  soundMuted: boolean;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function defaultGameState(): OrganicGameState {
  return {
    slotStatus: {},
    xp: 0,
    gems: 40, // Friendly starter gems so rewards feel alive immediately
    hearts: MAX_HEARTS,
    streak: 0,
    bestStreak: 0,
    lastActiveDate: null,
    streakFreezes: 0,
    dailyGoalXp: 50,
    todayDate: getTodayKey(),
    todayXp: 0,
    todayLessons: 0,
    todayMastered: 0,
    claimedQuests: [],
    lessonStars: {},
    claimedChests: {},
    perfectLessons: 0,
    soundMuted: false,
  };
}

function normalizeDayRollover(state: OrganicGameState): OrganicGameState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let next = { ...state };

  if (next.todayDate !== today) {
    next.todayDate = today;
    next.todayXp = 0;
    next.todayLessons = 0;
    next.todayMastered = 0;
    next.claimedQuests = [];
    // Restore hearts fresh on a new day
    next.hearts = MAX_HEARTS;

    if (next.lastActiveDate && next.lastActiveDate !== today && next.lastActiveDate !== yesterday) {
      if (next.streakFreezes > 0) {
        next.streakFreezes -= 1;
        next.lastActiveDate = yesterday;
      } else {
        next.streak = 0;
      }
    }
  }
  return next;
}

export function loadOrganicGameState(): OrganicGameState {
  if (typeof window === 'undefined') return defaultGameState();
  try {
    const raw = window.localStorage.getItem(GAME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OrganicGameState>;
      const merged: OrganicGameState = {
        ...defaultGameState(),
        ...parsed,
        slotStatus:
          parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
        lessonStars:
          parsed.lessonStars && typeof parsed.lessonStars === 'object' ? parsed.lessonStars : {},
        claimedChests:
          parsed.claimedChests && typeof parsed.claimedChests === 'object'
            ? parsed.claimedChests
            : {},
        claimedQuests: Array.isArray(parsed.claimedQuests) ? parsed.claimedQuests : [],
      };
      return normalizeDayRollover(merged);
    }

    // Smoothly migrate previous Organic Lab mastery progress so zero work is lost
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        slotStatus?: Record<number, SlotStatus>;
        lastCardId?: string;
      };
      const slotStatus =
        legacy.slotStatus && typeof legacy.slotStatus === 'object' ? legacy.slotStatus : {};
      const masteredCount = Object.values(slotStatus).filter((v) => v === 'mastered').length;
      return {
        ...defaultGameState(),
        slotStatus,
        lastCardId: legacy.lastCardId,
        xp: masteredCount * 5,
      };
    }
  } catch {
    // Ignore parse errors
  }
  return defaultGameState();
}

export function saveOrganicGameState(state: OrganicGameState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(state));
    // Keep legacy key in sync for safety
    window.localStorage.setItem(
      LEGACY_STORAGE_KEY,
      JSON.stringify({ slotStatus: state.slotStatus, lastCardId: state.lastCardId })
    );
  } catch {
    // Ignore quota errors
  }
}

export function applyXpAndStreak(state: OrganicGameState, addedXp: number): OrganicGameState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const base = normalizeDayRollover(state);
  const newTodayXp = base.todayXp + addedXp;
  let newStreak = base.streak;
  let newLastActive = base.lastActiveDate;

  if (addedXp > 0) {
    if (base.lastActiveDate === today) {
      // Already counted today
      newStreak = Math.max(1, base.streak);
    } else if (base.lastActiveDate === yesterday) {
      newStreak = base.streak + 1;
    } else {
      newStreak = 1;
    }
    newLastActive = today;
  }

  return {
    ...base,
    xp: base.xp + addedXp,
    todayXp: newTodayXp,
    streak: newStreak,
    bestStreak: Math.max(base.bestStreak, newStreak),
    lastActiveDate: newLastActive,
  };
}

export function getLevelInfo(xp: number): {
  level: number;
  currentXp: number;
  neededXp: number;
  pct: number;
} {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const currentXp = xp % XP_PER_LEVEL;
  const pct = Math.min(100, Math.round((currentXp / XP_PER_LEVEL) * 100));
  return { level, currentXp, neededXp: XP_PER_LEVEL, pct };
}

export interface DailyQuest {
  id: string;
  title: string;
  target: number;
  current: number;
  rewardGems: number;
}

export function getDailyQuests(state: OrganicGameState): DailyQuest[] {
  return [
    {
      id: 'quest-xp-50',
      title: 'Earn 50 XP today',
      target: 50,
      current: Math.min(50, state.todayXp),
      rewardGems: 15,
    },
    {
      id: 'quest-lessons-2',
      title: 'Complete 2 lessons',
      target: 2,
      current: Math.min(2, state.todayLessons),
      rewardGems: 20,
    },
    {
      id: 'quest-master-5',
      title: 'Master 5 new reactions',
      target: 5,
      current: Math.min(5, state.todayMastered),
      rewardGems: 15,
    },
  ];
}

export interface AchievementBadge {
  id: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  unlocked: boolean;
  color: string;
}

export function getAchievements(state: OrganicGameState): AchievementBadge[] {
  const masteredCount = Object.values(state.slotStatus).filter((v) => v === 'mastered').length;
  const completedLessons = Object.keys(state.lessonStars).length;
  const openedChests = Object.keys(state.claimedChests).length;
  const completedUnits = ORGANIC_UNIT_PATHS.filter((up) =>
    up.lessonNodes.every((ln) => (state.lessonStars[ln.id] ?? 0) > 0)
  ).length;

  return [
    {
      id: 'first-lesson',
      title: 'First Synthesis',
      desc: 'Complete 1 lesson on the path',
      current: Math.min(1, completedLessons),
      target: 1,
      unlocked: completedLessons >= 1,
      color: 'bg-emerald-500',
    },
    {
      id: 'streak-3',
      title: 'Wildfire Streak',
      desc: 'Reach a 3-day study streak',
      current: Math.min(3, state.bestStreak),
      target: 3,
      unlocked: state.bestStreak >= 3,
      color: 'bg-orange-500',
    },
    {
      id: 'perfect-run',
      title: 'Lab Perfectionist',
      desc: 'Finish a lesson with 100% accuracy',
      current: Math.min(1, state.perfectLessons),
      target: 1,
      unlocked: state.perfectLessons >= 1,
      color: 'bg-amber-500',
    },
    {
      id: 'chest-hunter',
      title: 'Treasure Hunter',
      desc: 'Open 3 bonus gem chests',
      current: Math.min(3, openedChests),
      target: 3,
      unlocked: openedChests >= 3,
      color: 'bg-sky-500',
    },
    {
      id: 'master-25',
      title: 'Reagent Pro',
      desc: 'Master 25 NCERT reactions',
      current: Math.min(25, masteredCount),
      target: 25,
      unlocked: masteredCount >= 25,
      color: 'bg-teal-500',
    },
    {
      id: 'unit-champ',
      title: 'Unit Champion',
      desc: 'Finish every lesson in 1 unit',
      current: Math.min(1, completedUnits),
      target: 1,
      unlocked: completedUnits >= 1,
      color: 'bg-violet-500',
    },
    {
      id: 'master-100',
      title: 'Century Club',
      desc: 'Master 100 NCERT reactions',
      current: Math.min(100, masteredCount),
      target: 100,
      unlocked: masteredCount >= 100,
      color: 'bg-indigo-500',
    },
    {
      id: 'master-all',
      title: 'Organic Legend',
      desc: 'Master all 328 reactions',
      current: Math.min(328, masteredCount),
      target: 328,
      unlocked: masteredCount >= 328,
      color: 'bg-rose-500',
    },
  ];
}
