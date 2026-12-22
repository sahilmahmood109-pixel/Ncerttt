import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { TapRevealCard } from '../data/tapReveal';
import { AiMistakeSubjectScope } from '../types/ncert';
import { postApiJson } from '../utils/apiUrl';
import { RecordAiUsageLogInput } from '../utils/cloudSync';
import { auth } from '../firebase';
import { CuteCatSignInPrompt } from './CuteCatSignInPrompt';
import { AiMarkdownText } from './TextbookText';

export type TapRevealAiMode = 'ncert_lines' | 'reagents' | 'traps' | 'hinglish' | 'custom';

interface TapAiMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  label?: string;
}

interface TapAiUsagePayload {
  requestId?: string;
  model?: string;
  subjectScope?: AiMistakeSubjectScope;
  promptTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  latencyMs?: number;
  pacificDateKey?: string;
  status?: 'success' | 'rate_limited' | 'error';
  httpStatus?: number;
}

export interface TapRevealNcertAiPanelProps {
  card: TapRevealCard;
  topicLabel: string;
  focusNum?: number | null;
  triggerNonce?: number;
  onClearFocusNum?: () => void;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
}

const MAX_CACHED_THREADS = 60;
const tapRevealThreadCache = new Map<string, TapAiMessage[]>();

function getThreadKey(cardId: string, focusNum: number | null | undefined): string {
  return `${cardId}::${focusNum ?? 'all'}`;
}

function saveThread(key: string, messages: TapAiMessage[]) {
  if (tapRevealThreadCache.has(key)) {
    tapRevealThreadCache.delete(key);
  }
  const clean = messages.filter((m) => m.text.trim().length > 0);
  if (clean.length === 0) return;
  tapRevealThreadCache.set(key, clean);
  if (tapRevealThreadCache.size > MAX_CACHED_THREADS) {
    const oldestKey = tapRevealThreadCache.keys().next().value;
    if (oldestKey) tapRevealThreadCache.delete(oldestKey);
  }
}

const QUICK_MODES: { mode: TapRevealAiMode; label: string; userLabel: string }[] = [
  {
    mode: 'ncert_lines',
    label: 'Exact NCERT Lines',
    userLabel: 'Show exact NCERT textbook lines for this reaction',
  },
  {
    mode: 'reagents',
    label: 'Reagents & Mechanism',
    userLabel: 'Explain exact NCERT reagents, conditions & mechanism',
  },
  {
    mode: 'traps',
    label: 'NCERT Traps',
    userLabel: 'Highlight NCERT exceptions & NEET traps here',
  },
  {
    mode: 'hinglish',
    label: 'Hinglish Summary',
    userLabel: 'Exact NCERT lines + easy Hinglish explanation',
  },
];

export const TapRevealNcertAiPanel: React.FC<TapRevealNcertAiPanelProps> = ({
  card,
  topicLabel,
  focusNum = null,
  triggerNonce = 0,
  onClearFocusNum,
  onRecordApiUsage,
}) => {
  const threadKey = getThreadKey(card.id, focusNum);
  const [messages, setMessages] = useState<TapAiMessage[]>(
    () => tapRevealThreadCache.get(threadKey) ?? [],
  );
  const [expanded, setExpanded] = useState<boolean>(() => {
    const cached = tapRevealThreadCache.get(threadKey);
    return Boolean(cached && cached.length > 0);
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [lastRequest, setLastRequest] = useState<{
    mode: TapRevealAiMode;
    customText?: string;
    userLabel: string;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const lastHandledNonceRef = useRef<number>(triggerNonce);

  // Sync thread when card or focusNum changes
  useEffect(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    const cached = tapRevealThreadCache.get(threadKey) ?? [];
    setMessages(cached);
    setExpanded(cached.length > 0);
    setInput('');
    setLoading(false);
    setErrorMsg(null);
    setSessionExpired(false);
    setLastRequest(null);
  }, [threadKey]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    if (expanded && messages.length > 0) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, loading, expanded]);

  const sendRequest = useCallback(
    async (
      mode: TapRevealAiMode,
      userLabel: string,
      customText?: string,
      isRetry = false,
      baseOverride?: TapAiMessage[],
    ) => {
      if (loading && baseOverride === undefined) return;
      if (!auth.currentUser) {
        setExpanded(true);
        setErrorMsg(null);
        setNeedsSignIn(true);
        return;
      }
      setNeedsSignIn(false);
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }

      const currentMessages = baseOverride ?? messages;
      const baseMessages =
        isRetry &&
        currentMessages.length > 0 &&
        currentMessages[currentMessages.length - 1].role === 'user'
          ? currentMessages.slice(0, -1)
          : currentMessages;

      const effectiveLabel =
        focusNum !== null ? `Blank (${focusNum}) · ${userLabel}` : userLabel;

      const userMsg: TapAiMessage = {
        id: `tu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        text: customText ? customText.trim() : effectiveLabel,
        label: effectiveLabel,
      };

      const optimistic = [...baseMessages, userMsg];
      setExpanded(true);
      setErrorMsg(null);
      setSessionExpired(false);
      setInput('');
      setLastRequest({ mode, customText, userLabel });
      setMessages(optimistic);
      saveThread(threadKey, optimistic);
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      let timedOut = false;
      const timeoutId = window.setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 24000);

      const safeScope: AiMistakeSubjectScope =
        card.subject === 'chemistry'
          ? 'chemistry'
          : card.subject === 'biology'
            ? 'botany'
            : 'all';

      try {
        const result = await postApiJson<{
          answer?: string;
          error?: string;
          usage?: TapAiUsagePayload;
        }>(
          '/api/tap-reveal/ncert-lines',
          {
            card: {
              id: card.id,
              title: card.title,
              subject: card.subject,
              topicLabel,
              questionImg: card.questionImg,
              focusNum,
              answers: card.answers.map((a) => ({
                num: a.num,
                answerImg: a.answerImg,
              })),
            },
            mode,
            studentMessage: customText ? customText.trim() : '',
            history: baseMessages.slice(-4).map((m) => ({
              role: m.role,
              text: m.text,
            })),
          },
          {
            signal: controller.signal,
            timeoutMs: 24000,
          },
        );

        if (abortRef.current !== controller) return;

        if (onRecordApiUsage && result.data.usage) {
          const u = result.data.usage;
          onRecordApiUsage({
            id: u.requestId,
            model: u.model || 'gemini-4-hydrogen',
            subjectScope: u.subjectScope || safeScope,
            mistakesCount: 0,
            promptTokens: Number(u.promptTokens ?? 0) || 0,
            outputTokens: Number(u.outputTokens ?? 0) || 0,
            totalTokens: Number(u.totalTokens ?? 0) || 0,
            latencyMs: Number(u.latencyMs ?? 0) || 0,
            status:
              u.status ??
              (result.ok ? 'success' : result.status === 429 ? 'rate_limited' : 'error'),
            httpStatus: Number(u.httpStatus ?? result.status) || result.status,
            pacificDateKey: u.pacificDateKey,
          });
        }

        if (!result.ok || !result.data.answer) {
          if (result.sessionExpired) {
            setSessionExpired(true);
          }
          throw new Error(
            result.data.error ||
              'Could not fetch NCERT exact lines right now. Please try again.',
          );
        }

        const aiMsg: TapAiMessage = {
          id: `ta_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'model',
          text: result.data.answer,
        };
        const updated = [...optimistic, aiMsg];
        setMessages(updated);
        saveThread(threadKey, updated);
      } catch (err) {
        if (abortRef.current !== controller) return;
        const isAbort =
          (err instanceof DOMException && err.name === 'AbortError') ||
          (err as Error)?.name === 'AbortError';
        if (isAbort) {
          if (timedOut) {
            setErrorMsg('Request timed out. Tap Retry to fetch the exact NCERT lines.');
          }
        } else {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : 'Could not reach NCERT AI. Please try again.',
          );
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (abortRef.current === controller) {
          abortRef.current = null;
          setLoading(false);
        }
      }
    },
    [card, focusNum, loading, messages, onRecordApiUsage, threadKey, topicLabel],
  );

  // Auto-open and fetch when parent triggers a specific blank's "NCERT Line" button
  useEffect(() => {
    if (triggerNonce > 0 && triggerNonce !== lastHandledNonceRef.current) {
      lastHandledNonceRef.current = triggerNonce;
      const existing = tapRevealThreadCache.get(threadKey) ?? [];
      setExpanded(true);
      if (existing.length === 0) {
        void sendRequest(
          'ncert_lines',
          'Show exact NCERT textbook lines for this reaction',
          undefined,
          false,
          [],
        );
      }
    }
  }, [triggerNonce, threadKey, sendRequest]);

  const handlePrimaryToggle = () => {
    if (!expanded) {
      setExpanded(true);
      if (messages.length === 0 && !loading) {
        void sendRequest(
          'ncert_lines',
          'Show exact NCERT textbook lines for this reaction',
        );
      }
    } else {
      setExpanded(false);
    }
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    void sendRequest('custom', trimmed, trimmed);
  };

  const handleResetThread = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    tapRevealThreadCache.delete(threadKey);
    setMessages([]);
    setErrorMsg(null);
    setLoading(false);
    setLastRequest(null);
  };

  const hasSavedAnswer = messages.some((m) => m.role === 'model');

  return (
    <div className="pt-1">
      {!expanded ? (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
          <button
            type="button"
            onClick={handlePrimaryToggle}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/[0.07] hover:bg-emerald-500/[0.14] text-emerald-800 dark:text-emerald-300 text-xs font-medium transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>
              {hasSavedAnswer ? 'View Exact NCERT Lines (AI)' : 'Exact NCERT Lines (AI)'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 opacity-75" />
          </button>

          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 hidden sm:inline">
            Quotes exact Class XI/XII NCERT textbook lines for this reaction
          </span>
        </div>
      ) : (
        <div className="mt-1 rounded-xl border border-emerald-500/30 dark:border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15 overflow-hidden">
          {/* Header Bar */}
          <div className="px-3.5 py-2.5 bg-emerald-50/80 dark:bg-emerald-950/35 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex flex-wrap items-center gap-1.5">
                  <span>NCERT Exact Lines</span>
                  <span className="text-zinc-400 dark:text-zinc-500 font-normal">·</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                    Sahil AI
                  </span>
                  {focusNum !== null && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 font-mono text-[11px]">
                      Blank ({focusNum})
                      {onClearFocusNum && (
                        <button
                          type="button"
                          onClick={onClearFocusNum}
                          aria-label="Show full card instead of single blank"
                          className="hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && !loading && (
                <button
                  type="button"
                  onClick={handleResetThread}
                  title="Clear AI conversation for this card"
                  className="px-2 py-1 text-[11px] font-medium rounded-md text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-white/70 dark:hover:bg-zinc-800/60 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden sm:inline">Clear</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="px-2 py-1 text-[11px] font-medium rounded-md text-zinc-600 dark:text-zinc-300 hover:bg-white/70 dark:hover:bg-zinc-800/60 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Hide</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick NCERT Action Strip */}
          <div className="px-3.5 py-2 border-b border-emerald-500/15 flex flex-wrap items-center gap-1.5 bg-white/60 dark:bg-[#141418]/70">
            {QUICK_MODES.map((q) => (
              <button
                key={q.mode}
                type="button"
                disabled={loading}
                onClick={() => void sendRequest(q.mode, q.userLabel)}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-zinc-200 dark:border-zinc-700/90 bg-white dark:bg-[#19191E] text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Response Thread */}
          <div className="p-3.5 space-y-3 max-h-[420px] overflow-y-auto bg-white/80 dark:bg-[#131317]/90">
            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[90%] rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 px-3 py-1.5 text-xs font-medium">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#18181D] px-3.5 py-3"
                >
                  <AiMarkdownText text={msg.text} />
                </div>
              ),
            )}

            {loading && (
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/25 text-xs text-emerald-800 dark:text-emerald-300">
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Reading reaction diagram &amp; locating exact NCERT textbook lines...</span>
              </div>
            )}

            {needsSignIn && !loading && (
              <CuteCatSignInPrompt
                compact
                subtitle="NCERT AI explanation ke liye sign in karein."
              />
            )}

            {errorMsg && !loading && (
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/[0.07] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-700 dark:text-rose-300">
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="break-words">{errorMsg}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {sessionExpired && (
                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Reload App</span>
                    </button>
                  )}
                  {lastRequest && (
                    <button
                      type="button"
                      onClick={() => {
                        setSessionExpired(false);
                        void sendRequest(
                          lastRequest.mode,
                          lastRequest.userLabel,
                          lastRequest.customText,
                          true,
                        );
                      }}
                      className="px-2.5 py-1 rounded-md border border-rose-500/40 bg-white dark:bg-zinc-900 text-rose-700 dark:text-rose-300 font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Custom Follow-up Doubt Input */}
          <form
            onSubmit={handleSubmitCustom}
            className="px-3 py-2.5 border-t border-emerald-500/15 bg-zinc-50/90 dark:bg-[#151519] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask about this reaction, reagent, or NCERT line (English / Hinglish)..."
              className="flex-1 min-w-0 px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1C1C22] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Ask NCERT AI"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
