import React, { useMemo, useState } from 'react';
import { User, sendEmailVerification } from 'firebase/auth';
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Loader2,
  Lock,
  Mail,
  MailCheck,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  AuthProviderType,
  QuestionReport,
  StudySession,
  UserSignupRecord,
} from '../types/ncert';
import { fetchAdminUserSessions } from '../utils/cloudSync';

interface AdminUsersViewProps {
  authUser: User | null;
  users: UserSignupRecord[];
  reports?: QuestionReport[];
  onRefreshUsers?: () => Promise<void>;
  onRefreshAuthUser?: () => Promise<void>;
  onNotify?: (message: string) => void;
}

function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatRelativeTime(iso: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getProviderLabel(provider: AuthProviderType): string {
  if (provider === 'google') return 'Google Sign-In';
  if (provider === 'password') return 'Email & Password';
  return 'Standard Auth';
}

export const AdminUsersView: React.FC<AdminUsersViewProps> = React.memo(
  ({
    authUser,
    users,
    reports = [],
    onRefreshUsers,
    onRefreshAuthUser,
    onNotify,
  }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [providerFilter, setProviderFilter] = useState<'all' | AuthProviderType>('all');
    const [sortBy, setSortBy] = useState<'signup-desc' | 'active-desc' | 'name-asc'>(
      'signup-desc'
    );
    const [copiedUid, setCopiedUid] = useState<string | null>(null);
    const [copiedAll, setCopiedAll] = useState(false);
    const [refreshingUsers, setRefreshingUsers] = useState(false);
    const [sendingVerification, setSendingVerification] = useState(false);
    const [refreshingVerification, setRefreshingVerification] = useState(false);
    const [selectedUserForTests, setSelectedUserForTests] =
      useState<UserSignupRecord | null>(null);
    const [userSessions, setUserSessions] = useState<StudySession[]>([]);
    const [loadingSessions, setLoadingSessions] = useState(false);
    const [sessionsError, setSessionsError] = useState<string | null>(null);
    const [sessionModeFilter, setSessionModeFilter] = useState<'all' | 'test'>('all');

    const handleOpenUserTests = async (targetUser: UserSignupRecord) => {
      if (!authUser) return;
      setSelectedUserForTests(targetUser);
      setLoadingSessions(true);
      setSessionsError(null);
      setUserSessions([]);
      try {
        const sessions = await fetchAdminUserSessions(authUser, targetUser.uid);
        setUserSessions(sessions);
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Could not load student mock test sessions.';
        setSessionsError(msg);
      } finally {
        setLoadingSessions(false);
      }
    };

    const handleRefreshList = async () => {
      if (!onRefreshUsers || refreshingUsers) return;
      setRefreshingUsers(true);
      try {
        await onRefreshUsers();
      } finally {
        setRefreshingUsers(false);
      }
    };

    const handleSendVerification = async () => {
      if (!authUser || sendingVerification) return;
      setSendingVerification(true);
      try {
        await sendEmailVerification(authUser);
        onNotify?.(`Verification link sent to ${authUser.email}.`);
      } catch {
        onNotify?.('Could not send verification email right now. Please try again.');
      } finally {
        setSendingVerification(false);
      }
    };

    const handleCheckVerification = async () => {
      if (!onRefreshAuthUser || refreshingVerification) return;
      setRefreshingVerification(true);
      try {
        await onRefreshAuthUser();
      } finally {
        setRefreshingVerification(false);
      }
    };

    // Combine /userSignups records with any historical reporters from /questionReports
    // so even users who signed up before /userSignups was added appear if they submitted a report
    const allUsers = useMemo(() => {
      const byUid = new Map<string, UserSignupRecord>();

      for (const u of users) {
        if (!u.uid) continue;
        byUid.set(u.uid, u);
      }

      for (const rep of reports) {
        if (!rep.reporterUid || byUid.has(rep.reporterUid)) continue;
        byUid.set(rep.reporterUid, {
          uid: rep.reporterUid,
          adminEmail: ADMIN_EMAIL,
          email: rep.reporterEmail || '',
          displayName: rep.reporterName || 'Student',
          photoURL: '',
          authProvider: 'other',
          emailVerified: true,
          signedUpAt: rep.reportedAt || '',
          lastSeenAt: rep.reportedAt || '',
        });
      }

      // Also include the current signed-in admin if not yet in snapshot
      if (authUser && !byUid.has(authUser.uid)) {
        const isGoogle = (authUser.providerData || []).some(
          (p) => p?.providerId === 'google.com'
        );
        const createdIso = authUser.metadata?.creationTime
          ? new Date(authUser.metadata.creationTime).toISOString()
          : new Date().toISOString();
        byUid.set(authUser.uid, {
          uid: authUser.uid,
          adminEmail: ADMIN_EMAIL,
          email: authUser.email || ADMIN_EMAIL,
          displayName: authUser.displayName || 'Admin',
          photoURL: authUser.photoURL || '',
          authProvider: isGoogle ? 'google' : 'password',
          emailVerified: Boolean(authUser.emailVerified),
          signedUpAt: createdIso,
          lastSeenAt: new Date().toISOString(),
        });
      }

      return Array.from(byUid.values());
    }, [users, reports, authUser]);

    const stats = useMemo(() => {
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;
      const sevenDaysMs = 7 * oneDayMs;

      let signedUpToday = 0;
      let signedUpLast7Days = 0;
      let activeLast24h = 0;
      let googleCount = 0;
      let emailPasswordCount = 0;
      let verifiedCount = 0;

      for (const u of allUsers) {
        const signupTime = new Date(u.signedUpAt).getTime();
        if (!Number.isNaN(signupTime)) {
          if (now - signupTime <= oneDayMs) signedUpToday++;
          if (now - signupTime <= sevenDaysMs) signedUpLast7Days++;
        }
        const seenTime = new Date(u.lastSeenAt).getTime();
        if (!Number.isNaN(seenTime) && now - seenTime <= oneDayMs) {
          activeLast24h++;
        }
        if (u.authProvider === 'google') googleCount++;
        if (u.authProvider === 'password') emailPasswordCount++;
        if (u.emailVerified) verifiedCount++;
      }

      return {
        total: allUsers.length,
        signedUpToday,
        signedUpLast7Days,
        activeLast24h,
        googleCount,
        emailPasswordCount,
        verifiedCount,
      };
    }, [allUsers]);

    const filteredUsers = useMemo(() => {
      const q = searchQuery.trim().toLowerCase();
      const filtered = allUsers.filter((u) => {
        if (providerFilter !== 'all' && u.authProvider !== providerFilter) {
          return false;
        }
        if (!q) return true;
        return (
          u.displayName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.uid.toLowerCase().includes(q)
        );
      });

      filtered.sort((a, b) => {
        if (sortBy === 'active-desc') {
          return (b.lastSeenAt || '').localeCompare(a.lastSeenAt || '');
        }
        if (sortBy === 'name-asc') {
          return (a.displayName || '').localeCompare(b.displayName || '');
        }
        return (b.signedUpAt || '').localeCompare(a.signedUpAt || '');
      });

      return filtered;
    }, [allUsers, providerFilter, searchQuery, sortBy]);

    const handleCopyEmail = async (uid: string, email: string) => {
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        setCopiedUid(uid);
        onNotify?.(`Copied ${email}`);
        window.setTimeout(() => setCopiedUid(null), 1800);
      } catch {
        onNotify?.('Could not copy email to clipboard.');
      }
    };

    const handleCopyAllEmails = async () => {
      const emails = filteredUsers
        .map((u) => u.email.trim())
        .filter((e) => e.length > 0);
      if (emails.length === 0) {
        onNotify?.('No emails found in current list.');
        return;
      }
      try {
        await navigator.clipboard.writeText(emails.join(', '));
        setCopiedAll(true);
        onNotify?.(`Copied ${emails.length} user email(s) to clipboard.`);
        window.setTimeout(() => setCopiedAll(false), 2000);
      } catch {
        onNotify?.('Could not copy emails to clipboard.');
      }
    };

    const handleExportCsv = () => {
      const headers = [
        'Display Name',
        'Email',
        'Signed Up At (ISO)',
        'Last Seen At (ISO)',
        'Auth Provider',
        'Email Verified',
        'User UID',
      ];
      const rows = filteredUsers.map((u) => [
        `"${(u.displayName || '').replace(/"/g, '""')}"`,
        `"${(u.email || '').replace(/"/g, '""')}"`,
        `"${u.signedUpAt || ''}"`,
        `"${u.lastSeenAt || ''}"`,
        `"${getProviderLabel(u.authProvider)}"`,
        `"${u.emailVerified ? 'Yes' : 'No'}"`,
        `"${u.uid}"`,
      ]);
      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join(
        '\n'
      );
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `knowyourncert_users_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      onNotify?.(`Exported ${filteredUsers.length} user(s) to CSV.`);
    };

    return (
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Panel · Registered Users Directory ({ADMIN_EMAIL})</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
              Registered Users &amp; Sign-Ups
            </h1>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>
                Privacy-isolated view: displays only account sign-up time, name, and email (private notes &amp; test answers remain encrypted to each student).
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onRefreshUsers && (
              <button
                type="button"
                onClick={handleRefreshList}
                disabled={refreshingUsers}
                className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${refreshingUsers ? 'animate-spin' : ''}`}
                />
                <span>{refreshingUsers ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyAllEmails}
              className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedAll ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedAll ? 'Copied All Emails' : 'Copy All Emails'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-2 text-xs font-extrabold rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Unverified Admin Email Notice */}
        {authUser && !authUser.emailVerified && (
          <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">
                  Verify your Admin email to load all student sign-ups
                </p>
                <p className="mt-0.5 opacity-90">
                  Sign in with Google or verify {authUser.email} so Firestore allows reading the full user directory.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSendVerification}
                disabled={sendingVerification}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-500/40 bg-white/80 dark:bg-[#131316] text-amber-900 dark:text-amber-200 hover:bg-white transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {sendingVerification ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <MailCheck className="w-3.5 h-3.5" />
                )}
                <span>Send Verification</span>
              </button>
              {onRefreshAuthUser && (
                <button
                  type="button"
                  onClick={handleCheckVerification}
                  disabled={refreshingVerification}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      refreshingVerification ? 'animate-spin' : ''
                    }`}
                  />
                  <span>I&apos;ve Verified</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
              <span>Total Signed-Up Users</span>
              <Users className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="mt-2 text-2xl font-mono font-black tabular-nums text-zinc-900 dark:text-zinc-50">
              {stats.total}
            </div>
            <div className="mt-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              +{stats.signedUpLast7Days} in last 7 days
            </div>
          </div>

          <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
              <span>New Today (24h)</span>
              <Calendar className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="mt-2 text-2xl font-mono font-black tabular-nums text-zinc-900 dark:text-zinc-50">
              {stats.signedUpToday}
            </div>
            <div className="mt-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              {stats.activeLast24h} active in last 24h
            </div>
          </div>

          <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
              <span>Sign-Up Methods</span>
              <Mail className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="mt-2 text-2xl font-mono font-black tabular-nums text-zinc-900 dark:text-zinc-50">
              {stats.googleCount}G / {stats.emailPasswordCount}E
            </div>
            <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              {stats.googleCount} Google · {stats.emailPasswordCount} Email/Pass
            </div>
          </div>

          <div className="p-4 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D]">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
              <span>Verified Emails</span>
              <UserCheck className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="mt-2 text-2xl font-mono font-black tabular-nums text-zinc-900 dark:text-zinc-50">
              {stats.verifiedCount}
            </div>
            <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              {stats.total > 0
                ? `${Math.round((stats.verifiedCount / stats.total) * 100)}% verified accounts`
                : '0% verified'}
            </div>
          </div>
        </div>

        {/* Search, Filter & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search user by name, email, or UID..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-zinc-100 dark:bg-[#181A24] border-2 border-zinc-200/80 dark:border-zinc-800">
              {(
                [
                  ['all', 'All Users'],
                  ['google', 'Google'],
                  ['password', 'Email/Password'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProviderFilter(key)}
                  className={`px-3 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                    providerFilter === key
                      ? 'bg-emerald-500 border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 text-white'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border-2 border-transparent'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'signup-desc' | 'active-desc' | 'name-asc'
                )
              }
              className="px-3 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-zinc-700 dark:text-zinc-200 focus:outline-none"
            >
              <option value="signup-desc">Sort: Newest Sign-Up</option>
              <option value="active-desc">Sort: Recently Active</option>
              <option value="name-asc">Sort: Name (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Users List / Table */}
        {filteredUsers.length === 0 ? (
          <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-2">
            <Users className="w-6 h-6 mx-auto text-zinc-400" />
            <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
              No matching users found
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
              Every student who signs up or logs in with Google or Email &amp; Password appears here automatically in real time.
            </p>
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#16161A] text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Student / User</th>
                    <th className="py-3 px-4">Email Address</th>
                    <th className="py-3 px-4">Signed Up On</th>
                    <th className="py-3 px-4">Last Seen</th>
                    <th className="py-3 px-4">Sign-In Method</th>
                    <th className="py-3 px-4 text-right">Mock Tests</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 text-xs">
                  {filteredUsers.map((userItem, index) => {
                    const initials = (userItem.displayName || userItem.email || 'S')
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((part) => part[0]?.toUpperCase() ?? '')
                      .join('');
                    const isAdminRow =
                      userItem.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

                    return (
                      <tr
                        key={userItem.uid}
                        className="hover:bg-zinc-50/80 dark:hover:bg-[#18181D] transition-colors"
                      >
                        <td className="py-3.5 px-4 font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                          {index + 1}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            {userItem.photoURL ? (
                              <img
                                src={userItem.photoURL}
                                alt={userItem.displayName}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-8 h-8 rounded-full object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center text-xs font-mono font-semibold shrink-0">
                                {initials || 'S'}
                              </div>
                            )}

                            <div className="min-w-0">
                              <div className="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                                <span className="truncate">
                                  {userItem.displayName || 'Student'}
                                </span>
                                {isAdminRow && (
                                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                                    (Admin)
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 truncate max-w-[180px]">
                                UID: {userItem.uid}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          {userItem.email ? (
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-zinc-800 dark:text-zinc-200">
                                {userItem.email}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyEmail(userItem.uid, userItem.email)
                                }
                                title="Copy email address"
                                className="p-1 rounded hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                              >
                                {copiedUid === userItem.uid ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          ) : (
                            <span className="text-zinc-400 italic">No email</span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-mono text-zinc-800 dark:text-zinc-200">
                            {formatDateTime(userItem.signedUpAt)}
                          </div>
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {formatRelativeTime(userItem.signedUpAt)}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 font-mono">
                            <Clock className="w-3 h-3 text-zinc-400" />
                            <span>{formatRelativeTime(userItem.lastSeenAt)}</span>
                          </div>
                          <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                            {formatDateTime(userItem.lastSeenAt)}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-medium text-zinc-800 dark:text-zinc-200">
                              {getProviderLabel(userItem.authProvider)}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                                userItem.emailVerified
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              <span>
                                {userItem.emailVerified
                                  ? 'Verified Email'
                                  : 'Unverified Email'}
                              </span>
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => void handleOpenUserTests(userItem)}
                            className="px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#191B24] hover:border-emerald-400 text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <BarChart3 className="w-3.5 h-3.5" />
                            <span>View Tests</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Student Mock Test Analytics Modal */}
        {selectedUserForTests && (
          <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-6">
            <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14151D] overflow-hidden shadow-2xl">
              <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-black text-zinc-900 dark:text-zinc-50 truncate">
                    {selectedUserForTests.displayName || 'Student'} · Test Analytics
                  </h2>
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {selectedUserForTests.email || selectedUserForTests.uid}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUserForTests(null)}
                  className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer shrink-0"
                  aria-label="Close test analytics"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
                {loadingSessions ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-2 text-xs text-zinc-500">
                    <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                    <span>Loading student mock tests...</span>
                  </div>
                ) : sessionsError ? (
                  <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs text-amber-800 dark:text-amber-200 space-y-1">
                    <div className="font-bold">Could not load sessions</div>
                    <div>{sessionsError}</div>
                    <div className="text-[11px] opacity-80">
                      (Make sure updated firestore.rules with admin read access are published.)
                    </div>
                  </div>
                ) : (
                  (() => {
                    const mockOnly = userSessions.filter((s) => s.mode === 'test');
                    const visibleSessions =
                      sessionModeFilter === 'test' ? mockOnly : userSessions;
                    const avgAcc =
                      visibleSessions.length > 0
                        ? Math.round(
                            visibleSessions.reduce((acc, s) => acc + s.accuracy, 0) /
                              visibleSessions.length
                          )
                        : 0;
                    const bestScore =
                      visibleSessions.length > 0
                        ? Math.max(...visibleSessions.map((s) => s.score))
                        : 0;

                    return (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          <div className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#191B24]">
                            <div className="text-[11px] text-zinc-500">Total Sessions</div>
                            <div className="text-lg font-black font-mono text-zinc-900 dark:text-zinc-50">
                              {userSessions.length}
                            </div>
                          </div>
                          <div className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#191B24]">
                            <div className="text-[11px] text-zinc-500">Mock Tests</div>
                            <div className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
                              {mockOnly.length}
                            </div>
                          </div>
                          <div className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#191B24]">
                            <div className="text-[11px] text-zinc-500">Avg Accuracy</div>
                            <div className="text-lg font-black font-mono text-zinc-900 dark:text-zinc-50">
                              {avgAcc}%
                            </div>
                          </div>
                          <div className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#191B24]">
                            <div className="text-[11px] text-zinc-500">Best Score</div>
                            <div className="text-lg font-black font-mono text-zinc-900 dark:text-zinc-50">
                              {bestScore}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSessionModeFilter('all')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                              sessionModeFilter === 'all'
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                            }`}
                          >
                            All ({userSessions.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setSessionModeFilter('test')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                              sessionModeFilter === 'test'
                                ? 'bg-emerald-600 text-white'
                                : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                            }`}
                          >
                            Mock Tests ({mockOnly.length})
                          </button>
                        </div>

                        {visibleSessions.length === 0 ? (
                          <div className="py-10 text-center text-xs text-zinc-500">
                            No {sessionModeFilter === 'test' ? 'mock tests' : 'sessions'} recorded yet for this student.
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {visibleSessions.map((s) => (
                              <div
                                key={s.id}
                                className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs"
                              >
                                <div className="min-w-0">
                                  <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                                    <span className="truncate">{s.chapterLabel}</span>
                                    <span
                                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${
                                        s.mode === 'test'
                                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                          : 'bg-zinc-500/15 text-zinc-600 dark:text-zinc-300'
                                      }`}
                                    >
                                      {s.mode === 'test' ? 'Mock Test' : 'Study'}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-zinc-500 font-mono">
                                    {formatDateTime(s.timestamp)} · {Math.round(s.durationSec / 60)}m {s.durationSec % 60}s
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 font-mono shrink-0">
                                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                                    {s.score}/{s.maxScore}
                                  </span>
                                  <span className="text-emerald-600 dark:text-emerald-400">
                                    {s.accuracy}%
                                  </span>
                                  <span className="text-[11px] text-zinc-500">
                                    +{s.correct} / -{s.incorrect}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);
