import type { ReactNode } from 'react';
import {
  Atom,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  BookOpenCheck,
  BookOpenText,
  ListChecks,
  FileCheck2,
  FileText,
  FlaskConical,
  Gauge,
  Layers,
  LayoutDashboard,
  Microscope,
  NotebookPen,
  PlusCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Trophy,
  Users,
} from 'lucide-react';
import { CATALOG_COUNTS, CATALOG_TOTAL_CHAPTERS } from '../data/catalogMeta';
import type { AppView } from '../types/app';

export interface NavItem {
  id: Exclude<AppView, 'practice'>;
  label: string;
  icon: ReactNode;
  count?: number;
}

export interface NavGroup {
  groupLabel: string;
  items: NavItem[];
}

export interface MobileBottomTab {
  id: Exclude<AppView, 'practice'>;
  label: string;
  icon: ReactNode;
}

export interface GetNavGroupsParams {
  isAdmin: boolean;
  totalPyqCount: number;
  sessionsCount: number;
  activeMistakeCount: number;
  unanalyzedMistakeCount: number;
  notedQuestionCount: number;
  bookmarksCount: number;
  customQuestionsCount: number;
  adminUsersCount: number;
  pendingAdminReportCount: number;
  adminReportsCount: number;
  adminAiUsageLogsCount: number;
}

export function getNavGroups({
  isAdmin,
  totalPyqCount,
  sessionsCount,
  activeMistakeCount,
  unanalyzedMistakeCount,
  notedQuestionCount,
  bookmarksCount,
  customQuestionsCount,
  adminUsersCount,
  pendingAdminReportCount,
  adminReportsCount,
  adminAiUsageLogsCount,
}: GetNavGroupsParams): NavGroup[] {
  return [
    {
      groupLabel: 'Study',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: <LayoutDashboard className="w-4 h-4" />,
        },
        {
          id: 'chapters',
          label: 'Chapters',
          icon: <BookOpen className="w-4 h-4" />,
          count: CATALOG_TOTAL_CHAPTERS,
        },
        {
          id: 'study-path',
          label: 'Study Path',
          icon: <Trophy className="w-4 h-4 text-amber-500" />,
        },
        {
          id: 'pyq',
          label: 'NEET PYQs',
          icon: <FileCheck2 className="w-4 h-4" />,
          count: totalPyqCount,
        },
        {
          id: 'builder',
          label: 'Mock Builder',
          icon: <SlidersHorizontal className="w-4 h-4" />,
        },
        {
          id: 'my-tests',
          label: 'My Tests',
          icon: <ListChecks className="w-4 h-4 text-sky-500" />,
          count: sessionsCount > 0 ? sessionsCount : undefined,
        },
      ],
    },
    {
      groupLabel: 'Revise',
      items: [
        {
          id: 'organic-lab',
          label: 'Organic Lab',
          icon: <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
          count: 328,
        },
        {
          id: 'bio-lab',
          label: 'Bio Lab',
          icon: <Microscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          count: CATALOG_COUNTS.bioLabVisuals,
        },
        {
          id: 'bio-vault',
          label: 'Bio Vault',
          icon: <BookOpenCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          count: CATALOG_COUNTS.bioVaultEntries,
        },
        {
          id: 'inorganic-vault',
          label: 'Inorganic Vault',
          icon: <Atom className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
          count: CATALOG_COUNTS.inorganicVaultEntries,
        },
        {
          id: 'pagewise',
          label: 'NCERT PageWise',
          icon: <BookOpenText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          count: 32,
        },
        {
          id: 'crux',
          label: 'NCERT Crux',
          icon: <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />,
          count: 7,
        },
        {
          id: 'revision',
          label: 'Flashcards',
          icon: <Layers className="w-4 h-4" />,
          count: CATALOG_COUNTS.flashcardsTotal,
        },
        {
          id: 'mistakes',
          label: 'Mistake Notebook',
          icon: <NotebookPen className="w-4 h-4" />,
          count: activeMistakeCount > 0 ? activeMistakeCount : undefined,
        },
      ],
    },
    {
      groupLabel: 'Notes & AI',
      items: [
        {
          id: 'notes',
          label: 'Short Notes',
          icon: <FileText className="w-4 h-4" />,
        },
        {
          id: 'ai-notes',
          label: 'AI Mistake Notes',
          icon: <Sparkles className="w-4 h-4" />,
          count: unanalyzedMistakeCount > 0 ? unanalyzedMistakeCount : undefined,
        },
        {
          id: 'my-notes',
          label: 'My Notes',
          icon: (
            <StickyNote
              className={`w-4 h-4 ${
                notedQuestionCount > 0 ? 'text-emerald-600 dark:text-[#39FF14]' : ''
              }`}
            />
          ),
          count: notedQuestionCount > 0 ? notedQuestionCount : undefined,
        },
        {
          id: 'bookmarks',
          label: 'Bookmarks',
          icon: <Bookmark className="w-4 h-4" />,
          count: bookmarksCount > 0 ? bookmarksCount : undefined,
        },
      ],
    },
    {
      groupLabel: 'Insights',
      items: [
        {
          id: 'analysis',
          label: 'Performance Analysis',
          icon: <BarChart3 className="w-4 h-4" />,
        },
        {
          id: 'notifications',
          label: 'Notifications',
          icon: <Bell className="w-4 h-4 text-indigo-500" />,
        },
      ],
    },
    ...(isAdmin
      ? [
          {
            groupLabel: 'Admin',
            items: [
              {
                id: 'admin-add-questions' as const,
                label: 'Add Questions',
                icon: <PlusCircle className="w-4 h-4 text-emerald-500" />,
                count: customQuestionsCount > 0 ? customQuestionsCount : undefined,
              },
              {
                id: 'admin-users' as const,
                label: 'Registered Users',
                icon: <Users className="w-4 h-4 text-emerald-500" />,
                count: adminUsersCount > 0 ? adminUsersCount : undefined,
              },
              {
                id: 'admin-reports' as const,
                label: 'Question Reports',
                icon: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
                count:
                  pendingAdminReportCount > 0
                    ? pendingAdminReportCount
                    : adminReportsCount > 0
                    ? adminReportsCount
                    : undefined,
              },
              {
                id: 'admin-api' as const,
                label: 'Gemini API Limits',
                icon: <Gauge className="w-4 h-4 text-emerald-500" />,
                count: adminAiUsageLogsCount > 0 ? adminAiUsageLogsCount : undefined,
              },
            ],
          },
        ]
      : []),
  ];
}

export const mobileBottomTabs: MobileBottomTab[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-5 h-5 stroke-[2.2]" /> },
  { id: 'chapters', label: 'Chapters', icon: <BookOpen className="w-5 h-5 stroke-[2.2]" /> },
  { id: 'pyq', label: 'PYQs', icon: <FileCheck2 className="w-5 h-5 stroke-[2.2]" /> },
  { id: 'analysis', label: 'Analysis', icon: <BarChart3 className="w-5 h-5 stroke-[2.2]" /> },
];
