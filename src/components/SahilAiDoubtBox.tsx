import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Square,
} from 'lucide-react';
import { CHAPTER_BY_ID } from '../data';
import { AiMistakeSubjectScope, Question, SUBJECT_LABELS } from '../types/ncert';
import {
  NATIVE_AUTH_PROXY_HINT,
  buildHtmlProxyErrorMessage,
  fetchApiPost,
  isNativeApp,
  looksLikeHtmlResponse,
  postApiJson,
} from '../utils/apiUrl';
import { RecordAiUsageLogInput } from '../utils/cloudSync';
import { auth } from '../firebase';
import { CuteCatSignInPrompt } from './CuteCatSignInPrompt';
import { MOTION_EASE, SahilThinkingIndicator } from './MotionPrimitives';
import { AiMarkdownText } from './TextbookText';

interface SahilChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  streaming?: boolean;
}

interface SahilAiDoubtBoxProps {
  question: Question;
  selectedIndex: number | null;
  compact?: boolean;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
}

interface SahilUsagePayload {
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

// Keep recent per-question Sahil AI threads in memory during the study session (bounded to 40 questions)
const questionThreadCache = new Map<string, SahilChatMessage[]>();
const MAX_CACHED_THREADS = 40;

function saveThreadToCache(questionId: string, messages: SahilChatMessage[]) {
  if (questionThreadCache.has(questionId)) {
    questionThreadCache.delete(questionId);
  }
  const cleanMessages = messages
    .filter((m) => m.text.trim().length > 0)
    .map((m) => ({
      id: m.id,
      role: m.role,
      text: m.text,
    }));
  questionThreadCache.set(questionId, cleanMessages);
  if (questionThreadCache.size > MAX_CACHED_THREADS) {
    const oldestKey = questionThreadCache.keys().next().value;
    if (oldestKey) questionThreadCache.delete(oldestKey);
  }
}

const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  {
    label: 'Explain simply',
    prompt: 'Explain why the correct answer is right in very simple, easy words.',
  },
  {
    label: 'Why other options wrong?',
    prompt: 'Why are the other options incorrect here? Briefly compare them.',
  },
  {
    label: 'NCERT concept & line',
    prompt: 'Which exact NCERT textbook concept or line is tested in this question?',
  },
  {
    label: 'Memory trick',
    prompt: 'Give me a short memory trick or mnemonic so I never forget this NCERT fact.',
  },
];

export const SahilAiDoubtBox: React.FC<SahilAiDoubtBoxProps> = ({
  question,
  selectedIndex,
  compact = false,
  onRecordApiUsage,
}) => {
  const [messages, setMessages] = useState<SahilChatMessage[]>(
    () => questionThreadCache.get(question.id) ?? []
  );
  const [expanded, setExpanded] = useState<boolean>(() => {
    const existing = questionThreadCache.get(question.id);
    return Boolean(existing && existing.length > 0);
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [waitingFirstToken, setWaitingFirstToken] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [lastDoubtAsked, setLastDoubtAsked] = useState<string>('');

  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Sync thread & abort in-flight stream when user navigates to another question
  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    const cached = questionThreadCache.get(question.id) ?? [];
    setMessages(cached);
    setExpanded(cached.length > 0);
    setInput('');
    setLoading(false);
    setWaitingFirstToken(false);
    setErrorMsg(null);
    setNeedsSignIn(false);
    setSessionExpired(false);
    setLastDoubtAsked('');
  }, [question.id]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Smooth scroll inside chat thread when new answer or streaming chunk arrives
  useEffect(() => {
    if (expanded && messages.length > 0) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, loading, expanded]);

  const handleStopRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
    setWaitingFirstToken(false);
    setMessages((prev) => {
      const finalized = prev.map((m) => (m.streaming ? { ...m, streaming: false } : m));
      saveThreadToCache(question.id, finalized);
      return finalized;
    });
  };

  const askSahilAi = async (doubtText: string, isRetry = false) => {
    const trimmed = doubtText.trim();
    if (!trimmed || loading) return;

    if (!auth.currentUser) {
      setExpanded(true);
      setErrorMsg(null);
      setNeedsSignIn(true);
      return;
    }

    setExpanded(true);
    setErrorMsg(null);
    setNeedsSignIn(false);
    setInput('');
    setLastDoubtAsked(trimmed);

    const baseMessages =
      isRetry &&
      messages.length > 0 &&
      messages[messages.length - 1].role === 'user' &&
      messages[messages.length - 1].text === trimmed
        ? messages.slice(0, -1)
        : messages;

    const userMsg: SahilChatMessage = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistoryBeforeSend = [...baseMessages];
    const optimisticMessages = [...baseMessages, userMsg];
    setMessages(optimisticMessages);
    saveThreadToCache(question.id, optimisticMessages);
    setSessionExpired(false);
    setLoading(true);
    setWaitingFirstToken(true);

    const chapter = CHAPTER_BY_ID[question.chapterId];
    const subjectRaw = chapter?.subject ?? 'zoology';
    const safeScope: AiMistakeSubjectScope =
      subjectRaw === 'zoology' ||
      subjectRaw === 'botany' ||
      subjectRaw === 'chemistry' ||
      subjectRaw === 'physics'
        ? subjectRaw
        : 'all';

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 45000);

    const aiMsgId = `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    let streamedSoFar = '';

    const recordUsageHelper = (usage: SahilUsagePayload | undefined, httpStatus: number, ok: boolean) => {
      if (!onRecordApiUsage || !usage) return;
      onRecordApiUsage({
        id: usage.requestId,
        model: usage.model || 'gemini-4-hydrogen',
        subjectScope: usage.subjectScope || safeScope,
        mistakesCount: 0,
        promptTokens: Number(usage.promptTokens ?? 0) || 0,
        outputTokens: Number(usage.outputTokens ?? 0) || 0,
        totalTokens: Number(usage.totalTokens ?? 0) || 0,
        latencyMs: Number(usage.latencyMs ?? 0) || 0,
        status:
          usage.status ?? (ok ? 'success' : httpStatus === 429 ? 'rate_limited' : 'error'),
        httpStatus: Number(usage.httpStatus ?? httpStatus) || httpStatus,
        pacificDateKey: usage.pacificDateKey,
      });
    };

    const requestBody = {
      stream: !isNativeApp(),
      question: {
        questionId: question.id,
        subject: subjectRaw,
        chapterTitle: chapter?.title ?? 'NCERT Chapter',
        chapterCode: chapter?.code ?? '',
        classLevel: chapter?.classLevel ?? '',
        section: question.section,
        prompt: question.plainPrompt || question.prompt,
        assertion: question.assertion ?? '',
        reason: question.reason ?? '',
        options: question.options,
        correctIndex: question.correctIndex,
        selectedIndex,
        ncertRef: question.ncertRef ?? '',
        explanation: question.explanation ?? '',
      },
      studentMessage: trimmed,
      history: nextHistoryBeforeSend.slice(-6).map((m) => ({
        role: m.role,
        text: m.text,
      })),
    };

    try {
      // Capacitor Android APK path: use native CapacitorHttp (bypasses WebView CORS & SSE issues)
      if (isNativeApp()) {
        const nativeResult = await postApiJson<{
          answer?: string;
          error?: string;
          usage?: SahilUsagePayload;
        }>('/api/sahil-ai/ask', requestBody, {
          signal: controller.signal,
          timeoutMs: 45000,
        });

        if (abortControllerRef.current !== controller) return;
        recordUsageHelper(nativeResult.data.usage, nativeResult.status, nativeResult.ok);

        if (!nativeResult.ok || !nativeResult.data.answer) {
          if (nativeResult.sessionExpired) {
            setSessionExpired(true);
          }
          throw new Error(
            nativeResult.data.error ||
              'Sahil AI could not answer right now. Please try again.'
          );
        }

        const aiMsg: SahilChatMessage = {
          id: aiMsgId,
          role: 'model',
          text: nativeResult.data.answer,
          streaming: false,
        };
        const updated = [...optimisticMessages, aiMsg];
        setWaitingFirstToken(false);
        setMessages(updated);
        saveThreadToCache(question.id, updated);
        return;
      }

      const fetched = await fetchApiPost('/api/sahil-ai/ask', requestBody, {
        signal: controller.signal,
        accept: 'text/event-stream, application/json',
      });

      if (abortControllerRef.current !== controller) return;

      if (fetched.isHtml) {
        const hint = buildHtmlProxyErrorMessage({
          usedUrl: fetched.usedUrl,
          isSpaFallback: fetched.isSpaFallback,
        });
        setSessionExpired(hint.sessionExpired);
        throw new Error(hint.message);
      }

      const response = fetched.response;
      const contentType = (response.headers.get('content-type') || '').toLowerCase();

      // Handle SSE streaming response (even if intermediate proxy redirected cleanly)
      if (response.ok && contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let finalUsage: SahilUsagePayload | undefined;
        let streamError: string | null = null;

        const processSseEvent = (rawEvent: string): boolean => {
          const lines = rawEvent
            .split('\n')
            .map((l) => l.trim())
            .filter((l) => l.startsWith('data:'));

          for (const line of lines) {
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            try {
              const payload = JSON.parse(jsonStr) as {
                delta?: string;
                done?: boolean;
                answer?: string;
                error?: string;
                usage?: SahilUsagePayload;
              };

              if (payload.error) {
                streamError = payload.error;
                finalUsage = payload.usage;
                return false;
              }

              if (payload.delta) {
                streamedSoFar += payload.delta;
                setWaitingFirstToken(false);
                const currentText = streamedSoFar;
                setMessages([
                  ...optimisticMessages,
                  {
                    id: aiMsgId,
                    role: 'model',
                    text: currentText,
                    streaming: true,
                  },
                ]);
              }

              if (payload.done) {
                if (payload.answer && !streamedSoFar) {
                  streamedSoFar = payload.answer;
                }
                finalUsage = payload.usage;
              }
            } catch {
              // Ignore malformed SSE frame
            }
          }
          return true;
        };

        let shouldContinue = true;
        while (shouldContinue) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split('\n\n');
          buffer = events.pop() ?? '';

          for (const rawEvent of events) {
            if (!processSseEvent(rawEvent)) {
              shouldContinue = false;
              await reader.cancel().catch(() => undefined);
              break;
            }
          }
        }

        if (shouldContinue && buffer.trim()) {
          processSseEvent(buffer);
        }

        if (finalUsage) {
          recordUsageHelper(finalUsage, response.status, !streamError);
        }

        if (streamError && !streamedSoFar.trim()) {
          throw new Error(streamError);
        }

        const finalAnswer = streamedSoFar.trim();
        if (!finalAnswer) {
          throw new Error('Sahil AI returned an empty response. Please tap Retry.');
        }

        const finalizedMessages: SahilChatMessage[] = [
          ...optimisticMessages,
          {
            id: aiMsgId,
            role: 'model',
            text: finalAnswer,
            streaming: false,
          },
        ];
        setWaitingFirstToken(false);
        setMessages(finalizedMessages);
        saveThreadToCache(question.id, finalizedMessages);
        return;
      }

      // Fallback: Non-streaming JSON response (or HTTP error JSON) — single body read
      const rawText = await response.text().catch(() => '');
      if (looksLikeHtmlResponse(rawText)) {
        const hint = buildHtmlProxyErrorMessage({
          usedUrl: fetched.usedUrl,
          isSpaFallback:
            rawText.toLowerCase().includes('id="root"') ||
            rawText.toLowerCase().includes('neo prep'),
        });
        setSessionExpired(hint.sessionExpired);
        throw new Error(hint.message);
      }

      let data: {
        answer?: string;
        error?: string;
        usage?: SahilUsagePayload;
      } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        data = {};
      }

      recordUsageHelper(data.usage, response.status, response.ok);

      if (!response.ok || !data.answer) {
        throw new Error(
          data.error || 'Sahil AI could not answer right now. Please try again.'
        );
      }

      if (abortControllerRef.current !== controller) return;
      const aiMsg: SahilChatMessage = {
        id: aiMsgId,
        role: 'model',
        text: data.answer,
        streaming: false,
      };
      const updated = [...optimisticMessages, aiMsg];
      setWaitingFirstToken(false);
      setMessages(updated);
      saveThreadToCache(question.id, updated);
    } catch (err) {
      if (abortControllerRef.current !== controller) return;
      const isAbort =
        err instanceof DOMException && err.name === 'AbortError'
          ? true
          : err instanceof Error && err.name === 'AbortError';

      if (streamedSoFar.trim().length > 0) {
        // Keep any partial streamed explanation already displayed
        const partialSaved: SahilChatMessage[] = [
          ...optimisticMessages,
          {
            id: aiMsgId,
            role: 'model',
            text: streamedSoFar.trim(),
            streaming: false,
          },
        ];
        setMessages(partialSaved);
        saveThreadToCache(question.id, partialSaved);
      } else if (isAbort) {
        if (timedOut) {
          setErrorMsg('Sahil AI took too long. Tap Retry for an instant answer.');
        }
      } else {
        const rawMessage = err instanceof Error ? err.message : '';
        if (/failed to fetch|networkerror|load failed/i.test(rawMessage) && isNativeApp()) {
          setErrorMsg(NATIVE_AUTH_PROXY_HINT);
        } else {
          setErrorMsg(
            rawMessage || 'Could not reach Sahil AI right now. Please try again.'
          );
        }
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setWaitingFirstToken(false);
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void askSahilAi(input, false);
  };

  const handleClearChat = () => {
    handleStopRequest();
    setMessages([]);
    questionThreadCache.delete(question.id);
    setErrorMsg(null);
    setSessionExpired(false);
    setLastDoubtAsked('');
  };

  const chapterMeta = CHAPTER_BY_ID[question.chapterId];
  const subjectName = chapterMeta ? SUBJECT_LABELS[chapterMeta.subject ?? 'zoology'] : 'NCERT';

  return (
    <div className="pt-3 mt-2 border-t border-zinc-200/80 dark:border-zinc-800/90 space-y-3">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setExpanded((v) => {
              const next = !v;
              if (next) {
                window.setTimeout(() => inputRef.current?.focus(), 140);
              }
              return next;
            });
          }}
          className="inline-flex items-center gap-2 text-left group cursor-pointer"
        >
          <span className="w-6 h-6 rounded-md bg-emerald-600/15 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
            Sahil AI
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            · Answer samajh nahi aaya? Ask doubt
          </span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          )}
        </button>

        {messages.length > 0 && expanded && (
          <button
            type="button"
            onClick={handleClearChat}
            className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Quick One-Tap Doubt Starters (visible in Study mode even before expanding, or inside expanded compact mode) */}
      {(!compact || expanded) && messages.length === 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp.label}
              type="button"
              disabled={loading}
              onClick={() => void askSahilAi(qp.prompt, false)}
              className="px-3 py-1.5 text-xs font-extrabold rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-white dark:bg-[#161820] text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {qp.label}
            </button>
          ))}
        </div>
      )}

      {/* Expandable Interactive Doubt Panel */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="rounded-3xl border-2 border-b-[4px] border-zinc-200 border-b-zinc-300 dark:border-zinc-800 dark:border-b-zinc-950 bg-white dark:bg-[#14161D] p-3.5 sm:p-4 space-y-3">
              {/* Conversation Messages */}
              {messages.length > 0 && (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {messages.map((msg) => {
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18, ease: MOTION_EASE }}
                        className={
                          msg.role === 'user'
                            ? 'flex justify-end'
                            : 'flex justify-start'
                        }
                      >
                        {msg.role === 'user' ? (
                          <div className="max-w-[85%] px-3.5 py-2 rounded-xl bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs sm:text-sm leading-relaxed">
                            {msg.text}
                          </div>
                        ) : (
                          <div className="w-full p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#18181D] space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                              <span>Sahil AI · {subjectName} NCERT Mentor</span>
                              {msg.streaming && (
                                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 animate-pulse">
                                  Explaining live...
                                </span>
                              )}
                            </div>
                            <AiMarkdownText
                              text={msg.text}
                              streaming={Boolean(msg.streaming)}
                            />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}

                  {loading && waitingFirstToken && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: MOTION_EASE }}
                      className="flex items-center justify-between gap-2"
                    >
                      <SahilThinkingIndicator />
                      <button
                        type="button"
                        onClick={handleStopRequest}
                        className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Square className="w-2.5 h-2.5 fill-current" />
                        <span>Stop</span>
                      </button>
                    </motion.div>
                  )}

                  <div ref={threadEndRef} />
                </div>
              )}

              {/* Cute Cat Sign-In Prompt for Guests */}
              {needsSignIn && (
                <CuteCatSignInPrompt
                  compact
                  subtitle="Sahil AI se doubt poochne ke liye sign in karein."
                />
              )}

              {/* Error Banner with Instant Retry & Session Reload */}
              {errorMsg && (
                <div className="p-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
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
                    {lastDoubtAsked && !loading && (
                      <button
                        type="button"
                        onClick={() => {
                          setSessionExpired(false);
                          void askSahilAi(lastDoubtAsked, true);
                        }}
                        className="px-2.5 py-1 rounded-md bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-red-800 dark:text-red-200 text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Follow-up Input Form */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={800}
                  disabled={loading}
                  placeholder="Ask Sahil AI your doubt (English or Hinglish)..."
                  className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-2xl border-2 border-b-[3px] border-zinc-200 border-b-zinc-300 dark:border-zinc-700 dark:border-b-zinc-900 bg-zinc-50 dark:bg-[#191C25] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 disabled:opacity-60"
                />
                {loading ? (
                  <button
                    type="button"
                    onClick={handleStopRequest}
                    className="px-3.5 py-2.5 rounded-2xl border-2 border-b-[3px] border-zinc-300 border-b-zinc-400 dark:border-zinc-700 dark:border-b-zinc-900 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 active:translate-y-[1px] active:border-b-2 transition-all text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600 dark:text-emerald-400" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="px-4 py-2.5 rounded-2xl border-2 border-b-[3px] border-emerald-500 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[1px] active:border-b-2 transition-all text-xs font-black uppercase tracking-wide inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Ask</span>
                  </button>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
