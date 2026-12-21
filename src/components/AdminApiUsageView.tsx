import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User, sendEmailVerification } from 'firebase/auth';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Gauge,
  KeyRound,
  Loader2,
  Lock,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  AdminServerApiUsageSnapshot,
  AiUsageLogRecord,
} from '../types/ncert';
import { requestApiJson } from '../utils/apiUrl';

interface AdminApiUsageViewProps {
  authUser: User | null;
  usageLogs: AiUsageLogRecord[];
  onRefreshLogs?: () => Promise<void>;
  onDeleteLog?: (logId: string) => Promise<void>;
  onRefreshAuthUser?: () => Promise<void>;
  onNotify?: (message: string) => void;
}

interface AdminLimitSettings {
  tierLabel: 'Free Tier' | 'Pay-as-you-go' | 'Custom';
  rpmLimit: number;
  rpdLimit: number;
  tpmLimit: number;
}

const LIMITS_STORAGE_KEY = 'know-your-ncert-admin-api-limits-v1';

const DEFAULT_LIMITS: AdminLimitSettings = {
  tierLabel: 'Free Tier',
  rpmLimit: 15,
  rpdLimit: 1500,
  tpmLimit: 250000,
};

function loadLimitSettings(): AdminLimitSettings {
  if (typeof window === 'undefined') return DEFAULT_LIMITS;
  try {
    const raw = window.localStorage.getItem(LIMITS_STORAGE_KEY);
    if (!raw) return DEFAULT_LIMITS;
    const parsed = JSON.parse(raw) as Partial<AdminLimitSettings>;
    return {
      tierLabel:
        parsed.tierLabel === 'Pay-as-you-go' || parsed.tierLabel === 'Custom'
          ? parsed.tierLabel
          : 'Free Tier',
      rpmLimit:
        typeof parsed.rpmLimit === 'number' && parsed.rpmLimit >= 1
          ? Math.round(parsed.rpmLimit)
          : DEFAULT_LIMITS.rpmLimit,
      rpdLimit:
        typeof parsed.rpdLimit === 'number' && parsed.rpdLimit >= 1
          ? Math.round(parsed.rpdLimit)
          : DEFAULT_LIMITS.rpdLimit,
      tpmLimit:
        typeof parsed.tpmLimit === 'number' && parsed.tpmLimit >= 1000
          ? Math.round(parsed.tpmLimit)
          : DEFAULT_LIMITS.tpmLimit,
    };
  } catch {
    return DEFAULT_LIMITS;
  }
}

function saveLimitSettings(settings: AdminLimitSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LIMITS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

function formatNumber(val: number): string {
  return new Intl.NumberFormat('en-IN').format(Math.max(0, Math.round(val)));
}

function formatCompactTokens(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)}k`;
  return String(Math.max(0, Math.round(val)));
}

function formatResetCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getPacificDateKeyClient(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
    const m = parts.find((p) => p.type === 'month')?.value ?? '01';
    const d = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${y}-${m}-${d}`;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function getBarColorClass(ratio: number): string {
  if (ratio >= 0.9) return 'bg-red-500';
  if (ratio >= 0.75) return 'bg-amber-500';
  return 'bg-emerald-500';
}

export const AdminApiUsageView: React.FC<AdminApiUsageViewProps> = ({
  authUser,
  usageLogs,
  onRefreshLogs,
  onDeleteLog,
  onRefreshAuthUser,
  onNotify,
}) => {
  const [serverSnapshot, setServerSnapshot] =
    useState<AdminServerApiUsageSnapshot | null>(null);
  const [loadingServer, setLoadingServer] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [limits, setLimits] = useState<AdminLimitSettings>(() => loadLimitSettings());
  const [showLimitEditor, setShowLimitEditor] = useState(false);
  const [draftRpm, setDraftRpm] = useState(() => String(loadLimitSettings().rpmLimit));
  const [draftRpd, setDraftRpd] = useState(() => String(loadLimitSettings().rpdLimit));
  const [draftTpm, setDraftTpm] = useState(() => String(loadLimitSettings().tpmLimit));
  const [sendingVerification, setSendingVerification] = useState(false);
  const [refreshingVerification, setRefreshingVerification] = useState(false);
  const [deletingLogId, setDeletingLogId] = useState<string | null>(null);

  const isVerifiedAdmin = Boolean(
    authUser &&
      authUser.email?.trim().toLowerCase() === ADMIN_EMAIL &&
      authUser.emailVerified
  );

  const fetchLiveServerUsage = useCallback(
    async (showToast = false) => {
      if (!authUser || !isVerifiedAdmin) return;
      setLoadingServer(true);
      setServerError(null);
      try {
        const idToken = await authUser.getIdToken();
        const res = await requestApiJson<AdminServerApiUsageSnapshot & { error?: string }>(
          'GET',
          '/api/admin/api-usage',
          {
            headers: {
              Authorization: `Bearer ${idToken}`,
            },
            timeoutMs: 15000,
          }
        );
        if (!res.ok) {
          throw new Error(res.data?.error || `Server returned HTTP ${res.status}`);
        }
        setServerSnapshot(res.data);
        if (showToast) {
          onNotify?.('Live Gemini API telemetry refreshed.');
        }
      } catch (err) {
        setServerError(
          err instanceof Error
            ? err.message
            : 'Could not load live server telemetry right now.'
        );
      } finally {
        setLoadingServer(false);
      }
    },
    [authUser, isVerifiedAdmin, onNotify]
  );

  useEffect(() => {
    if (!isVerifiedAdmin) return;
    void fetchLiveServerUsage(false);
    const interval = window.setInterval(() => {
      void fetchLiveServerUsage(false);
    }, 30000);
    return () => window.clearInterval(interval);
  }, [isVerifiedAdmin, fetchLiveServerUsage]);

  const handleRefreshAll = async () => {
    await Promise.all([
      fetchLiveServerUsage(true),
      onRefreshLogs ? onRefreshLogs().catch(() => undefined) : Promise.resolve(),
    ]);
  };

  const handleApplyPreset = (preset: 'Free Tier' | 'Pay-as-you-go') => {
    const next: AdminLimitSettings =
      preset === 'Free Tier'
        ? { tierLabel: 'Free Tier', rpmLimit: 15, rpdLimit: 1500, tpmLimit: 250000 }
        : {
            tierLabel: 'Pay-as-you-go',
            rpmLimit: 1000,
            rpdLimit: 10000,
            tpmLimit: 4000000,
          };
    setLimits(next);
    setDraftRpm(String(next.rpmLimit));
    setDraftRpd(String(next.rpdLimit));
    setDraftTpm(String(next.tpmLimit));
    saveLimitSettings(next);
    onNotify?.(`Quota reference set to ${preset}.`);
  };

  const handleSaveCustomLimits = (e: React.FormEvent) => {
    e.preventDefault();
    const rpm = Math.max(1, Math.min(100000, Math.round(Number(draftRpm) || 15)));
    const rpd = Math.max(1, Math.min(10000000, Math.round(Number(draftRpd) || 1500)));
    const tpm = Math.max(1000, Math.min(100000000, Math.round(Number(draftTpm) || 250000)));
    const next: AdminLimitSettings = {
      tierLabel: 'Custom',
      rpmLimit: rpm,
      rpdLimit: rpd,
      tpmLimit: tpm,
    };
    setLimits(next);
    setDraftRpm(String(rpm));
    setDraftRpd(String(rpd));
    setDraftTpm(String(tpm));
    saveLimitSettings(next);
    setShowLimitEditor(false);
    onNotify?.('Custom API limit thresholds saved.');
  };

  const handleSendVerification = async () => {
    if (!authUser || sendingVerification) return;
    setSendingVerification(true);
    try {
      await sendEmailVerification(authUser);
      onNotify?.(`Verification link sent to ${authUser.email}.`);
    } catch {
      onNotify?.('Could not send verification email right now.');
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

  const activePacificDate = serverSnapshot?.pacificDateKey ?? getPacificDateKeyClient();

  // Merge Firestore persistent logs + live server memory for accurate cross-restart today totals
  const mergedMetrics = useMemo(() => {
    const todayLogs = usageLogs.filter((l) => l.pacificDateKey === activePacificDate);
    const firestoreTodayRequests = todayLogs.length;
    const firestoreTodayTokens = todayLogs.reduce((sum, l) => sum + l.totalTokens, 0);
    const firestoreTodayPrompt = todayLogs.reduce((sum, l) => sum + l.promptTokens, 0);
    const firestoreTodayOutput = todayLogs.reduce((sum, l) => sum + l.outputTokens, 0);
    const firestoreTodayRateLimits = todayLogs.filter(
      (l) => l.status === 'rate_limited'
    ).length;
    const firestoreTodayErrors = todayLogs.filter((l) => l.status !== 'success').length;

    const liveTodayRequests = serverSnapshot?.today.requests ?? 0;
    const liveTodayTokens = serverSnapshot?.today.totalTokens ?? 0;
    const liveTodayPrompt = serverSnapshot?.today.promptTokens ?? 0;
    const liveTodayOutput = serverSnapshot?.today.outputTokens ?? 0;
    const liveTodayRateLimits = serverSnapshot?.today.rateLimitHits ?? 0;
    const liveTodayErrors = serverSnapshot?.today.errorCount ?? 0;

    // Deduplicate overlapping call IDs between Firestore & live server memory
    const seenIds = new Set<string>(todayLogs.map((l) => l.id));
    let extraLiveReqs = 0;
    let extraLiveTokens = 0;
    let extraLivePrompt = 0;
    let extraLiveOutput = 0;
    let extraLiveRateLimits = 0;
    let extraLiveErrors = 0;

    for (const call of serverSnapshot?.recentCalls ?? []) {
      if (call.pacificDateKey !== activePacificDate) continue;
      if (seenIds.has(call.id)) continue;
      extraLiveReqs += 1;
      extraLiveTokens += call.totalTokens;
      extraLivePrompt += call.promptTokens;
      extraLiveOutput += call.outputTokens;
      if (call.status === 'rate_limited') extraLiveRateLimits += 1;
      if (call.status !== 'success') extraLiveErrors += 1;
    }

    const todayRequests = Math.max(
      liveTodayRequests,
      firestoreTodayRequests + extraLiveReqs
    );
    const todayTokens = Math.max(liveTodayTokens, firestoreTodayTokens + extraLiveTokens);
    const todayPromptTokens = Math.max(
      liveTodayPrompt,
      firestoreTodayPrompt + extraLivePrompt
    );
    const todayOutputTokens = Math.max(
      liveTodayOutput,
      firestoreTodayOutput + extraLiveOutput
    );
    const todayRateLimits = Math.max(
      liveTodayRateLimits,
      firestoreTodayRateLimits + extraLiveRateLimits
    );
    const todayErrors = Math.max(liveTodayErrors, firestoreTodayErrors + extraLiveErrors);

    const allTimeRequests = Math.max(
      usageLogs.length + extraLiveReqs,
      serverSnapshot?.sinceBoot.requests ?? 0
    );
    const allTimeTokens = Math.max(
      usageLogs.reduce((sum, l) => sum + l.totalTokens, 0) + extraLiveTokens,
      serverSnapshot?.sinceBoot.totalTokens ?? 0
    );

    const successLatencies = todayLogs
      .filter((l) => l.status === 'success' && l.latencyMs > 0)
      .map((l) => l.latencyMs);
    const avgLatencyMs =
      serverSnapshot?.today.avgLatencyMs && serverSnapshot.today.avgLatencyMs > 0
        ? serverSnapshot.today.avgLatencyMs
        : successLatencies.length > 0
        ? Math.round(
            successLatencies.reduce((a, b) => a + b, 0) / successLatencies.length
          )
        : 0;

    return {
      todayRequests,
      todayTokens,
      todayPromptTokens,
      todayOutputTokens,
      todayRateLimits,
      todayErrors,
      allTimeRequests,
      allTimeTokens,
      avgLatencyMs,
    };
  }, [usageLogs, serverSnapshot, activePacificDate]);

  // 7-day breakdown grouped by Pacific date
  const dailyBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { dateKey: string; requests: number; tokens: number; rateLimits: number }
    >();

    for (const log of usageLogs) {
      const existing = map.get(log.pacificDateKey) ?? {
        dateKey: log.pacificDateKey,
        requests: 0,
        tokens: 0,
        rateLimits: 0,
      };
      existing.requests += 1;
      existing.tokens += log.totalTokens;
      if (log.status === 'rate_limited') existing.rateLimits += 1;
      map.set(log.pacificDateKey, existing);
    }

    // Ensure today reflects merged live + persistent counts
    map.set(activePacificDate, {
      dateKey: activePacificDate,
      requests: mergedMetrics.todayRequests,
      tokens: mergedMetrics.todayTokens,
      rateLimits: mergedMetrics.todayRateLimits,
    });

    return Array.from(map.values())
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 7);
  }, [usageLogs, activePacificDate, mergedMetrics]);

  // Combined recent calls (Firestore logs enriched + live server guest calls)
  const combinedCalls = useMemo(() => {
    type DisplayCall = {
      id: string;
      timestampIso: string;
      callerLabel: string;
      subjectScope: string;
      mistakesCount: number;
      promptTokens: number;
      outputTokens: number;
      totalTokens: number;
      latencyMs: number;
      status: 'success' | 'rate_limited' | 'error';
      httpStatus: number;
      persistedInCloud: boolean;
    };

    const byId = new Map<string, DisplayCall>();

    for (const log of usageLogs.slice(0, 40)) {
      byId.set(log.id, {
        id: log.id,
        timestampIso: log.occurredAtIso,
        callerLabel: log.userEmail || log.userName || 'Signed-in student',
        subjectScope: log.subjectScope,
        mistakesCount: log.mistakesCount,
        promptTokens: log.promptTokens,
        outputTokens: log.outputTokens,
        totalTokens: log.totalTokens,
        latencyMs: log.latencyMs,
        status: log.status,
        httpStatus: log.httpStatus,
        persistedInCloud: true,
      });
    }

    for (const live of serverSnapshot?.recentCalls ?? []) {
      if (byId.has(live.id)) continue;
      byId.set(live.id, {
        id: live.id,
        timestampIso: live.timestampIso,
        callerLabel: 'Guest / Live session',
        subjectScope: live.subjectScope,
        mistakesCount: live.mistakesCount,
        promptTokens: live.promptTokens,
        outputTokens: live.outputTokens,
        totalTokens: live.totalTokens,
        latencyMs: live.latencyMs,
        status: live.status,
        httpStatus: live.httpStatus,
        persistedInCloud: false,
      });
    }

    return Array.from(byId.values())
      .sort((a, b) => b.timestampIso.localeCompare(a.timestampIso))
      .slice(0, 30);
  }, [usageLogs, serverSnapshot]);

  // Access Gate
  if (!authUser || authUser.email?.trim().toLowerCase() !== ADMIN_EMAIL) {
    return (
      <div className="max-w-lg mx-auto py-16 text-center space-y-3">
        <Lock className="w-8 h-8 text-zinc-400 mx-auto" />
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Administrator Access Only
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Sign in with the verified admin account to view live Gemini API limits and usage.
        </p>
      </div>
    );
  }

  if (!authUser.emailVerified) {
    return (
      <div className="max-w-lg mx-auto py-12 px-6 rounded-3xl border-2 border-b-[5px] border-amber-400/50 border-b-amber-600/60 bg-amber-500/[0.06] text-center space-y-4">
        <MailCheck className="w-8 h-8 text-amber-500 mx-auto" />
        <div className="space-y-1.5">
          <h1 className="text-base font-black text-zinc-900 dark:text-zinc-100">
            Verify Admin Email to Unlock API Monitor
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
            For security, both Firestore and the live server telemetry endpoint require{' '}
            <span className="font-mono">{ADMIN_EMAIL}</span> to have a verified email.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => void handleSendVerification()}
            disabled={sendingVerification}
            className="px-3.5 py-2 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            {sendingVerification ? 'Sending...' : 'Send Verification Email'}
          </button>
          <button
            type="button"
            onClick={() => void handleCheckVerification()}
            disabled={refreshingVerification}
            className="px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            {refreshingVerification ? 'Checking...' : "I've Verified — Refresh"}
          </button>
        </div>
      </div>
    );
  }

  const rpdRatio = Math.min(1, mergedMetrics.todayRequests / Math.max(1, limits.rpdLimit));
  const rpdRemaining = Math.max(0, limits.rpdLimit - mergedMetrics.todayRequests);
  const rpmUsed = serverSnapshot?.liveMinute.requests ?? 0;
  const rpmRatio = Math.min(1, rpmUsed / Math.max(1, limits.rpmLimit));
  const tpmUsed = serverSnapshot?.liveMinute.tokens ?? 0;
  const tpmRatio = Math.min(1, tpmUsed / Math.max(1, limits.tpmLimit));

  const hasRateLimitAlert =
    mergedMetrics.todayRateLimits > 0 || (serverSnapshot?.liveMinute.rateLimited ?? 0) > 0;
  const isNearLimit = rpdRatio >= 0.8 || rpmRatio >= 0.8;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Telemetry · {limits.tierLabel} Reference</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
            Gemini API Limits &amp; Usage
          </h1>
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Model: {serverSnapshot?.activeModel ?? 'gemini-4-hydrogen'}</span>
            <span>·</span>
            <span
              className={
                serverSnapshot?.apiKeyConfigured === false
                  ? 'text-red-500'
                  : 'text-emerald-600 dark:text-emerald-400'
              }
            >
              {serverSnapshot
                ? serverSnapshot.apiKeyConfigured
                  ? 'API Key Active'
                  : 'API Key Missing'
                : 'Checking server...'}
            </span>
            {serverSnapshot && (
              <>
                <span>·</span>
                <span>
                  Daily reset in {formatResetCountdown(serverSnapshot.secondsUntilReset)} (PT)
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowLimitEditor((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202B] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Plan Limits</span>
          </button>

          <button
            type="button"
            onClick={() => void handleRefreshAll()}
            disabled={loadingServer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 text-white text-xs font-extrabold active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {loadingServer ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Optional Plan Limit Settings Panel */}
      {showLimitEditor && (
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Reference Quota Ceiling
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Match your active Google AI Studio / Gemini API billing tier so usage bars show
                accurate remaining capacity.
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyPreset('Free Tier')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  limits.tierLabel === 'Free Tier'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Free Tier (15 RPM · 1.5k RPD)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('Pay-as-you-go')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  limits.tierLabel === 'Pay-as-you-go'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Paid Tier (1k RPM · 10k RPD)
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSaveCustomLimits}
            className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-zinc-200/80 dark:border-zinc-800/80 items-end"
          >
            <div>
              <label className="block text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                Requests / Min (RPM)
              </label>
              <input
                type="number"
                min={1}
                value={draftRpm}
                onChange={(e) => setDraftRpm(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                Requests / Day (RPD)
              </label>
              <input
                type="number"
                min={1}
                value={draftRpd}
                onChange={(e) => setDraftRpd(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                Tokens / Min (TPM)
              </label>
              <input
                type="number"
                min={1000}
                step={1000}
                value={draftTpm}
                onChange={(e) => setDraftTpm(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              Save Custom Limits
            </button>
          </form>
        </div>
      )}

      {/* Server Fetch Error */}
      {serverError && (
        <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] flex items-center justify-between gap-3 text-xs text-amber-800 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Live server telemetry unavailable: {serverError}</span>
          </div>
          <button
            type="button"
            onClick={() => void fetchLiveServerUsage(false)}
            className="font-medium underline whitespace-nowrap cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Live Health Status Strip */}
      <div
        className={`p-4 rounded-3xl border-2 border-b-[5px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          serverSnapshot?.apiKeyConfigured === false
            ? 'border-red-500/30 bg-red-500/[0.06]'
            : hasRateLimitAlert
            ? 'border-red-500/30 bg-red-500/[0.06]'
            : isNearLimit
            ? 'border-amber-500/30 bg-amber-500/[0.06]'
            : 'border-emerald-500/25 bg-emerald-500/[0.05]'
        }`}
      >
        <div className="flex items-start gap-3">
          {serverSnapshot?.apiKeyConfigured === false ? (
            <KeyRound className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          ) : hasRateLimitAlert ? (
            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          ) : isNearLimit ? (
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5 text-xs">
            <div className="font-semibold text-zinc-900 dark:text-zinc-100">
              {serverSnapshot?.apiKeyConfigured === false
                ? 'GEMINI_API_KEY is not configured on the server'
                : hasRateLimitAlert
                ? `Rate limit (HTTP 429) hit ${mergedMetrics.todayRateLimits} time${mergedMetrics.todayRateLimits === 1 ? '' : 's'} today`
                : isNearLimit
                ? 'Approaching configured API quota ceiling'
                : 'Gemini API quota healthy — no rate-limit hits today'}
            </div>
            <div className="text-zinc-600 dark:text-zinc-400">
              {serverSnapshot?.lastRateLimit
                ? `Last 429 at ${formatDateTime(serverSnapshot.lastRateLimit.timestampIso)}: ${serverSnapshot.lastRateLimit.message}`
                : `Pacific quota day ${activePacificDate} · ${formatNumber(rpdRemaining)} estimated daily requests remaining before Midnight PT reset.`}
            </div>
          </div>
        </div>
        <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
          {mergedMetrics.avgLatencyMs > 0
            ? `Avg latency ${(mergedMetrics.avgLatencyMs / 1000).toFixed(1)}s`
            : 'No calls today yet'}
        </div>
      </div>

      {/* Primary Quota Gauge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Daily Requests (RPD) */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-extrabold">Daily Requests (RPD)</span>
            <Gauge className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl font-mono font-black tabular-nums text-zinc-950 dark:text-zinc-50">
              {formatNumber(mergedMetrics.todayRequests)}
              <span className="text-sm font-normal text-zinc-400 dark:text-zinc-500">
                {' '}
                / {formatNumber(limits.rpdLimit)}
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {(rpdRatio * 100).toFixed(1)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`relative h-full rounded-full transition-all duration-300 ${getBarColorClass(rpdRatio)}`}
              style={{ width: `${Math.min(100, rpdRatio * 100)}%` }}
            >
              <span className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            {formatNumber(rpdRemaining)} left · {mergedMetrics.todayErrors} errors today
          </div>
        </div>

        {/* Card 2: Live Requests / Min (RPM) */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-extrabold">Live 60s Window (RPM)</span>
            <Activity className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl font-mono font-black tabular-nums text-zinc-950 dark:text-zinc-50">
              {formatNumber(rpmUsed)}
              <span className="text-sm font-normal text-zinc-400 dark:text-zinc-500">
                {' '}
                / {formatNumber(limits.rpmLimit)}
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {(rpmRatio * 100).toFixed(0)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`relative h-full rounded-full transition-all duration-300 ${getBarColorClass(rpmRatio)}`}
              style={{ width: `${Math.min(100, rpmRatio * 100)}%` }}
            >
              <span className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            {formatNumber(Math.max(0, limits.rpmLimit - rpmUsed))} RPM headroom ·{' '}
            {formatCompactTokens(tpmUsed)} / {formatCompactTokens(limits.tpmLimit)} TPM
          </div>
        </div>

        {/* Card 3: Tokens Today & All-Time */}
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-extrabold">Tokens Used Today</span>
            <Zap className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl font-mono font-black tabular-nums text-zinc-950 dark:text-zinc-50">
              {formatCompactTokens(mergedMetrics.todayTokens)}
            </div>
            <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              All-time: {formatCompactTokens(mergedMetrics.allTimeTokens)}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`relative h-full rounded-full transition-all duration-300 ${getBarColorClass(tpmRatio)}`}
              style={{
                width: `${Math.min(100, Math.max(tpmRatio * 100, mergedMetrics.todayTokens > 0 ? 4 : 0))}%`,
              }}
            >
              <span className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            In: {formatCompactTokens(mergedMetrics.todayPromptTokens)} · Out:{' '}
            {formatCompactTokens(mergedMetrics.todayOutputTokens)} ·{' '}
            {formatNumber(mergedMetrics.allTimeRequests)} total calls
          </div>
        </div>
      </div>

      {/* 7-Day Daily Quota History */}
      <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-400" />
            <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
              Daily Usage History (Pacific Reset Days)
            </h2>
          </div>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Last {dailyBreakdown.length} active {dailyBreakdown.length === 1 ? 'day' : 'days'}
          </span>
        </div>

        <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
          {dailyBreakdown.map((day) => {
            const pct = Math.min(100, (day.requests / Math.max(1, limits.rpdLimit)) * 100);
            const isToday = day.dateKey === activePacificDate;
            return (
              <div
                key={day.dateKey}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs"
              >
                <div className="w-36 font-mono tabular-nums text-zinc-700 dark:text-zinc-300 shrink-0">
                  {day.dateKey} {isToday ? '(Today)' : ''}
                </div>
                <div className="flex-1 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/90 overflow-hidden">
                  <div
                    className={`h-full ${getBarColorClass(pct / 100)}`}
                    style={{ width: `${Math.max(pct, day.requests > 0 ? 2 : 0)}%` }}
                  />
                </div>
                <div className="font-mono tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0 text-right">
                  {formatNumber(day.requests)} req · {formatCompactTokens(day.tokens)} tok
                  {day.rateLimits > 0 ? (
                    <span className="text-red-500"> · {day.rateLimits}× 429</span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent API Calls Log */}
      <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800/90 flex items-center justify-between gap-3">
          <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
            Recent Gemini API Calls
          </h2>
          <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            Showing {combinedCalls.length} most recent
          </span>
        </div>

        {combinedCalls.length === 0 ? (
          <div className="p-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
            No AI Mistake Analysis calls recorded yet. Once students generate revision notes,
            requests, token usage, latency, and any HTTP 429 alerts will appear here live.
          </div>
        ) : (
          <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
            {combinedCalls.map((call) => (
              <div
                key={call.id}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:bg-zinc-50/70 dark:hover:bg-[#17171B] transition-colors"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono font-semibold shrink-0 ${
                        call.status === 'success'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : call.status === 'rate_limited'
                          ? 'text-red-500'
                          : 'text-amber-500'
                      }`}
                    >
                      {call.httpStatus}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {call.callerLabel}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                      · {call.subjectScope} · {call.mistakesCount} Qs
                    </span>
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                    {formatDateTime(call.timestampIso)} · {formatNumber(call.totalTokens)}{' '}
                    tokens ({formatCompactTokens(call.promptTokens)} in /{' '}
                    {formatCompactTokens(call.outputTokens)} out)
                    {call.latencyMs > 0
                      ? ` · ${(call.latencyMs / 1000).toFixed(1)}s`
                      : ''}
                  </div>
                </div>

                {call.persistedInCloud && onDeleteLog && (
                  <button
                    type="button"
                    disabled={deletingLogId === call.id}
                    onClick={async () => {
                      setDeletingLogId(call.id);
                      try {
                        await onDeleteLog(call.id);
                      } finally {
                        setDeletingLogId(null);
                      }
                    }}
                    title="Delete log entry"
                    className="self-start sm:self-center p-1.5 rounded-md text-zinc-400 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Honest Transparency Footnote */}
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
        Note: Google&apos;s Gemini API does not expose a live billing balance endpoint. Remaining
        quota above is tracked from actual Know Your NCERT server calls, real Gemini token usage
        metadata, and live HTTP 429 rate-limit signals against your selected tier reference. For
        account-wide Google Cloud quota across external projects, check Google AI Studio.
      </p>
    </div>
  );
};
