import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  HardDriveDownload,
  Headphones,
  Highlighter,
  Loader2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  RotateCcw,
  SkipForward,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import { BIO_VOICE_OPTIONS, BioVoiceName } from '../data/biologyAudioScripts';
import { postApiJson } from '../utils/apiUrl';
import { VoiceHighlightCue } from '../utils/bioVoiceCache';
import { sanitizeVoiceCuesList } from '../utils/bioPublishedVoice';
import {
  StaticBioAudioManifestEntry,
  buildStaticAudioId,
  deleteStaticBioAudioPage,
  fetchStaticBioAudioManifest,
  fetchStaticBioAudioPageDetail,
  loadCachedStaticManifest,
  resolveStaticAssetUrl,
  saveCachedStaticManifest,
} from '../utils/bioStaticAudio';
import { RecordAiUsageLogInput, isAdminUser } from '../utils/cloudSync';
import { buildFallbackVoiceCues } from '../utils/pdfTextMatcher';

export interface ActiveVoiceHighlight {
  pageNumber: number;
  cueIndex: number;
  totalCues: number;
  lineStart?: number;
  lineEnd?: number;
  anchorQuote: string;
  spokenText: string;
  progressFrac: number;
  isPlaying: boolean;
}

export interface PageTextBundle {
  pageText: string;
  numberedLines: string;
}

interface BiologyPageVoiceBarProps {
  authUser?: User | null;
  chapterId: string;
  chapterTitle: string;
  currentPage: number;
  numPages: number;
  getPageLines: (pageNum: number) => Promise<PageTextBundle>;
  onGoToPage: (pageNum: number) => void;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
  onActiveHighlightChange?: (highlight: ActiveVoiceHighlight | null) => void;
  onPublishedPagesChange?: (pages: Set<number>) => void;
}

const SPEED_OPTIONS = [0.85, 1, 1.25, 1.5] as const;

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const BiologyPageVoiceBar: React.FC<BiologyPageVoiceBarProps> = ({
  authUser,
  chapterId,
  chapterTitle,
  currentPage,
  numPages,
  getPageLines,
  onGoToPage,
  onRecordApiUsage,
  onActiveHighlightChange,
  onPublishedPagesChange,
}) => {
  const isVerifiedAdmin = Boolean(isAdminUser(authUser) && authUser?.emailVerified);

  const [voiceName, setVoiceName] = useState<BioVoiceName>(() => {
    try {
      const saved = window.localStorage.getItem('kyn_bio_voice_name') as BioVoiceName | null;
      if (saved && BIO_VOICE_OPTIONS.some((v) => v.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'Kore';
  });

  const [lineHighlightEnabled, setLineHighlightEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('kyn_bio_voice_highlight');
      if (saved === '0') return false;
    } catch {
      // ignore
    }
    return true;
  });

  // Zero-Firestore static manifest map keyed by audioId (`${chapterId}_p${pageNumber}`)
  const [manifestMap, setManifestMap] = useState<Record<string, StaticBioAudioManifestEntry>>(() =>
    loadCachedStaticManifest(),
  );

  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isLoadingMeta, setIsLoadingMeta] = useState(false);
  const [adminActionStage, setAdminActionStage] = useState<null | 'generating' | 'deleting'>(null);
  const [batchGenerateState, setBatchGenerateState] = useState<{
    current: number;
    total: number;
    savedCount: number;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioEnded, setAudioEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loadedVersionIso, setLoadedVersionIso] = useState<string>('');
  const [activeScript, setActiveScript] = useState<string>('');
  const [cues, setCues] = useState<VoiceHighlightCue[]>([]);
  const [showScript, setShowScript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [readyToTapPlay, setReadyToTapPlay] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activePageKeyRef = useRef<string>('');
  const abortRef = useRef<AbortController | null>(null);
  const batchCancelRef = useRef<boolean>(false);
  const pendingAutoPlayRef = useRef<boolean>(false);

  const currentAudioId = buildStaticAudioId(chapterId, currentPage);
  const savedEntry = manifestMap[currentAudioId] ?? null;
  const pageKey = `${chapterId}::p${currentPage}`;

  // Load static audio manifest once on mount (0 Firestore reads!)
  useEffect(() => {
    let active = true;
    void fetchStaticBioAudioManifest().then((nextMap) => {
      if (active) setManifestMap(nextMap);
    });
    return () => {
      active = false;
    };
  }, []);

  // Set of saved page numbers for the active chapter
  const savedPagesForChapter = useMemo(() => {
    const pages = new Set<number>();
    const safeChapterPrefix = chapterId
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 64);
    for (const meta of Object.values(manifestMap)) {
      if (meta.chapterId === safeChapterPrefix || meta.chapterId === chapterId) {
        if (meta.pageNumber >= 1 && meta.pageNumber <= numPages) {
          pages.add(meta.pageNumber);
        }
      }
    }
    return pages;
  }, [manifestMap, chapterId, numPages]);

  const sortedSavedPages = useMemo(
    () => Array.from(savedPagesForChapter).sort((a, b) => a - b),
    [savedPagesForChapter],
  );

  const nextAvailableSavedPage = useMemo(() => {
    const after = sortedSavedPages.find((p) => p > currentPage);
    if (after !== undefined) return after;
    return sortedSavedPages.find((p) => p !== currentPage) ?? null;
  }, [sortedSavedPages, currentPage]);

  // Bubble saved page set to parent PDF viewer for page-strip badges
  useEffect(() => {
    onPublishedPagesChange?.(savedPagesForChapter);
  }, [savedPagesForChapter, onPublishedPagesChange]);

  // Auto-dismiss transient status notices
  useEffect(() => {
    if (!noticeMsg) return;
    const t = window.setTimeout(() => setNoticeMsg(null), 5000);
    return () => window.clearTimeout(t);
  }, [noticeMsg]);

  // Persist admin voice selection
  useEffect(() => {
    try {
      window.localStorage.setItem('kyn_bio_voice_name', voiceName);
    } catch {
      // ignore
    }
  }, [voiceName]);

  // Persist live line-highlight toggle
  useEffect(() => {
    try {
      window.localStorage.setItem('kyn_bio_voice_highlight', lineHighlightEnabled ? '1' : '0');
    } catch {
      // ignore
    }
  }, [lineHighlightEnabled]);

  // Track active chapter so switching chapters immediately cancels any in-flight batch generation
  const activeChapterIdRef = useRef(chapterId);
  useEffect(() => {
    if (activeChapterIdRef.current !== chapterId) {
      batchCancelRef.current = true;
      activeChapterIdRef.current = chapterId;
      setBatchGenerateState(null);
      setAdminActionStage(null);
    }
  }, [chapterId]);

  // Reset player cleanly when chapter or page changes
  useEffect(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    pendingAutoPlayRef.current = false;

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
    }

    activePageKeyRef.current = pageKey;
    setIsLoadingMeta(false);
    setIsPlaying(false);
    setAudioEnded(false);
    setReadyToTapPlay(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioUrl(null);
    setLoadedVersionIso('');
    setErrorMsg(null);
    setActiveScript('');
    setCues([]);
    onActiveHighlightChange?.(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId, currentPage, pageKey]);

  // Pre-set expected duration if manifest entry exists
  useEffect(() => {
    if (savedEntry && savedEntry.durationSec > 0 && duration === 0) {
      setDuration(savedEntry.durationSec);
    }
  }, [savedEntry, duration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      batchCancelRef.current = true;
      if (abortRef.current) abortRef.current.abort();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
      }
      onActiveHighlightChange?.(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Single source of truth for loading static MP3 audioUrl into HTMLAudioElement
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioUrl) {
      audio.pause();
      audio.removeAttribute('src');
      return;
    }

    audio.src = audioUrl;
    audio.playbackRate = playbackRate;
    audio.load();

    if (pendingAutoPlayRef.current) {
      pendingAutoPlayRef.current = false;
      const attemptPlay = async () => {
        try {
          audio.currentTime = 0;
          audio.playbackRate = playbackRate;
          await audio.play();
          setReadyToTapPlay(false);
        } catch (err) {
          const name = (err as Error)?.name || '';
          if (name === 'NotAllowedError') {
            setReadyToTapPlay(true);
          } else if (name !== 'AbortError') {
            setErrorMsg('Audio ready — tap Play to start listening.');
          }
        }
      };
      void attemptPlay();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioUrl]);

  // Sync playbackRate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // 60fps requestAnimationFrame clock while audio plays for zero-lag millisecond cue transitions
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastReported = -1;
    const tick = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        const t = audio.currentTime;
        if (Math.abs(t - lastReported) >= 0.08) {
          lastReported = t;
          setCurrentTime(t);
        }
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration((prev) => (Math.abs(prev - audio.duration) > 0.05 ? audio.duration : prev));
        }
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  // Compute active cue index using exact audio-frame startSec/endSec (zero drift!) with startFrac fallback
  const activeCueIndex = useMemo(() => {
    if (cues.length === 0) return -1;
    if (!isPlaying && (currentTime <= 0.05 || audioEnded)) return -1;

    const hasExactSeconds =
      typeof cues[0].startSec === 'number' && typeof cues[0].endSec === 'number';
    if (hasExactSeconds) {
      const t = currentTime + 0.03;
      const idx = cues.findIndex(
        (c) =>
          typeof c.startSec === 'number' &&
          typeof c.endSec === 'number' &&
          t >= c.startSec &&
          t < c.endSec,
      );
      if (idx >= 0) return idx;
      const lastCue = cues[cues.length - 1];
      if (typeof lastCue.startSec === 'number' && t >= lastCue.startSec) {
        return cues.length - 1;
      }
      return 0;
    }

    const frac = duration > 0 ? Math.max(0, Math.min(0.9999, currentTime / duration)) : 0;
    const idx = cues.findIndex((c) => frac >= c.startFrac && frac < c.endFrac);
    if (idx >= 0) return idx;
    return frac >= cues[cues.length - 1].startFrac ? cues.length - 1 : 0;
  }, [cues, isPlaying, currentTime, duration, audioEnded]);

  // Push active cue upward to PDF canvas overlay ONLY when active cue / play state / toggle actually changes (never 40fps!)
  useEffect(() => {
    if (!onActiveHighlightChange) return;
    if (!lineHighlightEnabled || activeCueIndex < 0 || !cues[activeCueIndex]) {
      onActiveHighlightChange(null);
      return;
    }
    const cue = cues[activeCueIndex];
    onActiveHighlightChange({
      pageNumber: currentPage,
      cueIndex: activeCueIndex,
      totalCues: cues.length,
      lineStart: cue.lineStart,
      lineEnd: cue.lineEnd,
      anchorQuote: cue.anchorQuote,
      spokenText: cue.spokenText,
      progressFrac: cue.startFrac,
      isPlaying,
    });
  }, [
    onActiveHighlightChange,
    lineHighlightEnabled,
    activeCueIndex,
    cues,
    currentPage,
    isPlaying,
  ]);

  /**
   * Student & Admin Instant Static MP3 Playback (ZERO Firestore reads, ZERO AI calls!)
   */
  const playStaticPageAudio = useCallback(async () => {
    if (!savedEntry || isLoadingMeta || adminActionStage) return;
    setErrorMsg(null);
    setAudioEnded(false);
    setReadyToTapPlay(false);

    // If this exact static version is already loaded in <audio>, resume immediately
    if (audioUrl && loadedVersionIso === savedEntry.updatedAtIso && audioRef.current) {
      try {
        if (audioEnded) {
          audioRef.current.currentTime = 0;
        }
        audioRef.current.playbackRate = playbackRate;
        await audioRef.current.play();
        return;
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Playback blocked — tap Play again.');
        return;
      }
    }

    const targetKey = pageKey;
    setIsLoadingMeta(true);
    try {
      const detail = await fetchStaticBioAudioPageDetail(savedEntry);
      if (activePageKeyRef.current !== targetKey) return;

      let resolvedCues = detail.cues;
      if (resolvedCues.length === 0 && detail.script) {
        const bundle = await getPageLines(currentPage).catch(() => ({
          pageText: '',
          numberedLines: '',
        }));
        resolvedCues = buildFallbackVoiceCues(detail.script, bundle.pageText);
      } else if (
        resolvedCues.length > 1 &&
        resolvedCues.every((c) => c.lineStart === 1 && c.lineEnd === 1)
      ) {
        // Auto-heal legacy cues saved when line numbers collapsed to 1..1 so anchorQuote highlights exact PDF lines
        resolvedCues = resolvedCues.map((c) => ({
          ...c,
          lineStart: undefined,
          lineEnd: undefined,
        }));
      }
      if (activePageKeyRef.current !== targetKey) return;

      const streamUrl = resolveStaticAssetUrl(detail.audioUrl, detail.updatedAtIso);
      pendingAutoPlayRef.current = true;
      setActiveScript(detail.script);
      setCues(resolvedCues);
      setLoadedVersionIso(detail.updatedAtIso);
      if (detail.durationSec > 0) setDuration(detail.durationSec);
      setAudioUrl(streamUrl);
    } catch (err) {
      if (activePageKeyRef.current !== targetKey) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not load saved audio for this page. Please try again.',
      );
    } finally {
      if (activePageKeyRef.current === targetKey) {
        setIsLoadingMeta(false);
      }
    }
  }, [
    savedEntry,
    isLoadingMeta,
    adminActionStage,
    audioUrl,
    loadedVersionIso,
    audioEnded,
    playbackRate,
    pageKey,
    currentPage,
    getPageLines,
  ]);

  /**
   * Admin-only core helper: generates Sarvam Hinglish audio + exact line cues on server
   * AND saves .mp3 + .json + manifest.json directly into /public/assets/biology-audio/ (0 Firestore writes!)
   */
  const generateAndSaveStaticPageForAdmin = useCallback(
    async (
      targetPage: number,
      forceRegenerate: boolean,
      signal?: AbortSignal,
    ): Promise<{
      entry: StaticBioAudioManifestEntry;
      script: string;
      cues: VoiceHighlightCue[];
    }> => {
      if (!authUser || !isVerifiedAdmin) {
        throw new Error('Only the verified admin can generate Biology page audio.');
      }

      const bundle = await getPageLines(targetPage);
      if (!bundle.pageText || bundle.pageText.trim().length < 20) {
        throw new Error(`Page ${targetPage} does not have enough readable NCERT text.`);
      }

      const idToken = await authUser.getIdToken();
      const result = await postApiJson<{
        savedStatic?: boolean;
        manifestEntry?: StaticBioAudioManifestEntry;
        audioUrl?: string;
        metaUrl?: string;
        script?: string;
        cues?: VoiceHighlightCue[];
        mimeType?: string;
        voiceName?: BioVoiceName;
        durationSec?: number;
        ttsEngine?: string;
        quotaExhausted?: boolean;
        error?: string;
        usage?: RecordAiUsageLogInput;
      }>(
        '/api/bio-page-voice',
        {
          chapterId,
          chapterTitle,
          pageNumber: targetPage,
          pageText: bundle.pageText.slice(0, 11800),
          numberedLines: bundle.numberedLines.slice(0, 13800),
          voiceName,
          forceRegenerate,
        },
        {
          signal,
          timeoutMs: 120000,
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        },
      );

      // Method 1 is strictly 0-Firestore: server already records API usage in memory without touching Firestore quota
      void onRecordApiUsage;

      if (!result.ok || !result.data?.manifestEntry || !result.data?.audioUrl) {
        const err = new Error(
          result.data?.error ||
            `Could not generate Hinglish explanation for Page ${targetPage}.`,
        ) as Error & { status?: number; quotaExhausted?: boolean };
        err.status = result.status;
        err.quotaExhausted = result.status === 429 || Boolean(result.data?.quotaExhausted);
        throw err;
      }

      const entry = result.data.manifestEntry;
      const script = (result.data.script || '').trim();
      const serverCues = sanitizeVoiceCuesList(result.data.cues);
      const resolvedCues =
        serverCues.length > 0 ? serverCues : buildFallbackVoiceCues(script, bundle.pageText);

      // Update in-memory & cached manifest immediately
      setManifestMap((prev) => {
        const next = { ...prev, [entry.audioId]: entry };
        saveCachedStaticManifest(next);
        return next;
      });

      return { entry, script, cues: resolvedCues };
    },
    [authUser, isVerifiedAdmin, chapterId, chapterTitle, voiceName, getPageLines, onRecordApiUsage],
  );

  /**
   * Admin single-page Generate & Save (or Update Audio)
   */
  const handleAdminGenerateCurrent = useCallback(
    async (forceRegenerate = false) => {
      if (!isVerifiedAdmin || adminActionStage || batchGenerateState) return;
      setErrorMsg(null);
      setNoticeMsg(null);
      setAudioEnded(false);
      setReadyToTapPlay(false);

      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);

      const targetKey = pageKey;
      const controller = new AbortController();
      abortRef.current = controller;
      setAdminActionStage('generating');

      try {
        const { entry, script, cues: nextCues } = await generateAndSaveStaticPageForAdmin(
          currentPage,
          forceRegenerate,
          controller.signal,
        );
        if (activePageKeyRef.current !== targetKey) return;

        const streamUrl = resolveStaticAssetUrl(entry.audioUrl, entry.updatedAtIso);
        pendingAutoPlayRef.current = true;
        setActiveScript(script);
        setCues(nextCues);
        setLoadedVersionIso(entry.updatedAtIso);
        setDuration(entry.durationSec);
        setAudioUrl(streamUrl);
        setNoticeMsg(
          `Page ${currentPage} saved to app bundle (${entry.ttsEngine}) · ${nextCues.length} synced segments · 0 Firestore writes.`,
        );
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        if (activePageKeyRef.current !== targetKey) return;
        setErrorMsg(
          err instanceof Error ? err.message : 'Could not generate Page audio right now.',
        );
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        if (activePageKeyRef.current === targetKey) {
          setAdminActionStage(null);
        }
      }
    },
    [
      isVerifiedAdmin,
      adminActionStage,
      batchGenerateState,
      pageKey,
      currentPage,
      generateAndSaveStaticPageForAdmin,
    ],
  );

  /**
   * Admin batch helper: Generate & Save all remaining pages of this chapter (0 Firestore writes!)
   */
  const handleAdminGenerateRemainingPages = useCallback(async () => {
    if (!isVerifiedAdmin || adminActionStage || batchGenerateState) return;
    const targetChapterId = chapterId;
    const remainingPages: number[] = [];
    for (let p = 1; p <= numPages; p++) {
      if (!savedPagesForChapter.has(p)) {
        remainingPages.push(p);
      }
    }
    if (remainingPages.length === 0) {
      setNoticeMsg('All pages of this chapter are already saved in the app bundle!');
      return;
    }

    setErrorMsg(null);
    setNoticeMsg(null);
    batchCancelRef.current = false;
    let savedCount = 0;
    const failedPages: number[] = [];
    let lastPageError = '';

    setBatchGenerateState({ current: 0, total: remainingPages.length, savedCount: 0 });
    try {
      for (let i = 0; i < remainingPages.length; i++) {
        if (batchCancelRef.current || activeChapterIdRef.current !== targetChapterId) break;
        const pageNum = remainingPages[i];
        setBatchGenerateState({
          current: i + 1,
          total: remainingPages.length,
          savedCount,
        });
        setAdminActionStage('generating');
        try {
          await generateAndSaveStaticPageForAdmin(pageNum, false);
          if (activeChapterIdRef.current !== targetChapterId) break;
          savedCount += 1;
          if (i + 1 < remainingPages.length && !batchCancelRef.current) {
            await new Promise((r) => window.setTimeout(r, 350));
          }
        } catch (pageErr) {
          if (activeChapterIdRef.current !== targetChapterId) break;
          const typedErr = pageErr as Error & { status?: number; quotaExhausted?: boolean };
          const msg = typedErr instanceof Error ? typedErr.message : '';
          lastPageError = msg;
          failedPages.push(pageNum);
          const lower = msg.toLowerCase();
          const isFatalBatchError =
            typedErr?.quotaExhausted ||
            typedErr?.status === 429 ||
            typedErr?.status === 401 ||
            typedErr?.status === 403 ||
            typedErr?.status === 503 ||
            lower.includes('sarvam_api_key') ||
            lower.includes('quota') ||
            lower.includes('rate limit') ||
            lower.includes('admin');
          if (isFatalBatchError) {
            setErrorMsg(msg || 'Generation paused due to API/auth limit.');
            break;
          }
        }
      }
      if (activeChapterIdRef.current === targetChapterId) {
        if (savedCount > 0) {
          const skipSuffix =
            failedPages.length > 0
              ? ` · Skipped page${failedPages.length === 1 ? '' : 's'} ${failedPages.join(', ')}`
              : '';
          setNoticeMsg(
            `Saved ${savedCount} page${savedCount === 1 ? '' : 's'} into app audio bundle (0 Firestore writes)${skipSuffix}.`,
          );
        } else if (failedPages.length > 0 && lastPageError) {
          setErrorMsg(`Could not generate page ${failedPages[0]}: ${lastPageError}`);
        }
      }
    } finally {
      if (activeChapterIdRef.current === targetChapterId) {
        setAdminActionStage(null);
        setBatchGenerateState(null);
      }
    }
  }, [
    isVerifiedAdmin,
    adminActionStage,
    batchGenerateState,
    chapterId,
    numPages,
    savedPagesForChapter,
    generateAndSaveStaticPageForAdmin,
  ]);

  /**
   * Admin delete current saved static page audio
   */
  const handleAdminDeleteCurrent = useCallback(async () => {
    if (!authUser || !isVerifiedAdmin || !savedEntry || adminActionStage) return;
    setErrorMsg(null);
    setAdminActionStage('deleting');
    try {
      await deleteStaticBioAudioPage(authUser, savedEntry.audioId);
      setManifestMap((prev) => {
        const next = { ...prev };
        delete next[savedEntry.audioId];
        saveCachedStaticManifest(next);
        return next;
      });
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
      }
      setAudioUrl(null);
      setLoadedVersionIso('');
      setActiveScript('');
      setCues([]);
      setIsPlaying(false);
      onActiveHighlightChange?.(null);
      setNoticeMsg(`Removed saved audio for Page ${currentPage}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not remove saved audio.');
    } finally {
      setAdminActionStage(null);
    }
  }, [authUser, isVerifiedAdmin, savedEntry, adminActionStage, currentPage, onActiveHighlightChange]);

  const handlePrimaryPlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying && audio) {
      audio.pause();
      return;
    }
    if (savedEntry) {
      void playStaticPageAudio();
    } else if (isVerifiedAdmin) {
      void handleAdminGenerateCurrent(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
      setAudioEnded(false);
    }
  };

  const handleSeekToCue = (cue: VoiceHighlightCue) => {
    const audio = audioRef.current;
    if (!audio || !audioUrl || duration <= 0) return;
    const rawTarget =
      typeof cue.startSec === 'number' ? cue.startSec + 0.01 : cue.startFrac * duration + 0.04;
    const targetSec = Math.max(0, Math.min(duration - 0.08, rawTarget));
    audio.currentTime = targetSec;
    setCurrentTime(targetSec);
    setAudioEnded(false);
    if (audio.paused) {
      void audio.play().catch(() => {
        // ignore autoplay rejections
      });
    }
  };

  const handleSkip = (deltaSec: number) => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;
    const clamped = Math.max(0, Math.min(duration || 0, audio.currentTime + deltaSec));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    setAudioEnded(false);
  };

  const handleCycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
  };

  const activeCue = activeCueIndex >= 0 ? cues[activeCueIndex] : null;
  const isBusy = Boolean(isLoadingMeta || adminActionStage || batchGenerateState);
  const unsavedCount = Math.max(0, numPages - savedPagesForChapter.size);

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/95 dark:bg-[#151519] px-3.5 py-3 shrink-0">
      <audio
        ref={audioRef}
        preload="auto"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setAudioEnded(false);
          setReadyToTapPlay(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setAudioEnded(true);
        }}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration)) setDuration(el.duration);
          el.playbackRate = playbackRate;
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onError={(e) => {
          if (e.currentTarget.getAttribute('src') && audioUrl) {
            setIsPlaying(false);
            setErrorMsg('Audio playback error. Tap Play again to reload.');
          }
        }}
      />

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Primary CTA + Page Audio Status */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {savedEntry || isVerifiedAdmin ? (
              <button
                type="button"
                onClick={handlePrimaryPlayPause}
                disabled={isBusy}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-65 ${
                  isPlaying
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : savedEntry
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-zinc-900 hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white'
                }`}
              >
                {adminActionStage === 'generating' ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Generating Page {currentPage}...</span>
                  </>
                ) : isLoadingMeta ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Loading Page {currentPage}...</span>
                  </>
                ) : isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Page {currentPage}</span>
                  </>
                ) : readyToTapPlay ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Audio Ready · Tap to Play</span>
                  </>
                ) : audioEnded ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay Page {currentPage}</span>
                  </>
                ) : savedEntry ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Hinglish Audio · P.{currentPage}</span>
                  </>
                ) : (
                  <>
                    <HardDriveDownload className="w-3.5 h-3.5" />
                    <span>Generate &amp; Save · P.{currentPage}</span>
                  </>
                )}
              </button>
            ) : (
              <div className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-xs font-medium text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-2 shrink-0">
                <Headphones className="w-3.5 h-3.5 text-zinc-400" />
                <span>Audio Coming Soon · P.{currentPage}</span>
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {savedEntry ? (
                  <Radio className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <Headphones className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                )}
                <span className="truncate">
                  Page {currentPage} · Hinglish Line-by-Line NCERT Audio
                </span>
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                {savedEntry ? (
                  <>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                      Ready · Static MP3
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {savedEntry.cuesCount} lines synced
                    </span>
                    {savedEntry.durationSec > 0 && !duration && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatAudioTime(savedEntry.durationSec)}
                        </span>
                      </>
                    )}
                  </>
                ) : isVerifiedAdmin ? (
                  <span>Not generated yet · Saves directly to app audio bundle (0 Firestore quota)</span>
                ) : (
                  <span>
                    Audio ready in chapter:{' '}
                    <strong className="font-mono tabular-nums text-zinc-700 dark:text-zinc-200">
                      {savedPagesForChapter.size}/{numPages}
                    </strong>
                  </span>
                )}

                {savedPagesForChapter.size > 0 && (savedEntry || isVerifiedAdmin) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {savedPagesForChapter.size}/{numPages} saved
                    </span>
                  </>
                )}

                {activeCue && lineHighlightEnabled && activeCue.anchorQuote && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-700 dark:text-amber-400 font-medium truncate max-w-[260px]">
                      {activeCue.lineStart
                        ? `L${activeCue.lineStart}${
                            activeCue.lineEnd && activeCue.lineEnd !== activeCue.lineStart
                              ? `–${activeCue.lineEnd}`
                              : ''
                          }: `
                        : ''}
                      &ldquo;{activeCue.anchorQuote}&rdquo;
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {!savedEntry && !isVerifiedAdmin && nextAvailableSavedPage !== null && (
              <button
                type="button"
                onClick={() => onGoToPage(nextAvailableSavedPage)}
                className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20 inline-flex items-center gap-1 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Go to Audio P.{nextAvailableSavedPage}</span>
              </button>
            )}

            {savedEntry && (
              <>
                <button
                  type="button"
                  onClick={handleCycleSpeed}
                  title="Change audio playback speed"
                  className="px-2 py-1.5 text-[11px] font-mono tabular-nums font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {playbackRate}x
                </button>

                <button
                  type="button"
                  onClick={() => setLineHighlightEnabled((v) => !v)}
                  title="Highlight the exact NCERT lines on the PDF while audio explains them"
                  className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors inline-flex items-center gap-1 cursor-pointer ${
                    lineHighlightEnabled
                      ? 'border-amber-500/50 bg-amber-500/12 text-amber-800 dark:text-amber-300'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Highlighter className="w-3.5 h-3.5" />
                  <span>Line Sync</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowScript((s) => !s)}
                  disabled={!activeScript}
                  className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                    showScript
                      ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Script</span>
                </button>
              </>
            )}

            {/* Admin-Only Controls: Sarvam Voice Selector, Regenerate, Generate All, Delete */}
            {isVerifiedAdmin && (
              <>
                <select
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value as BioVoiceName)}
                  disabled={isBusy}
                  aria-label="Select Sarvam Hinglish mentor voice"
                  title="Admin voice for generating Biology page audio"
                  className="px-2 py-1.5 text-[11px] font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-700 dark:text-zinc-200 focus:outline-none cursor-pointer"
                >
                  {BIO_VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      Voice: {v.label}
                    </option>
                  ))}
                </select>

                {savedEntry && (
                  <>
                    <button
                      type="button"
                      onClick={() => void handleAdminGenerateCurrent(true)}
                      disabled={isBusy}
                      title="Regenerate fresh Hinglish audio and overwrite saved static MP3"
                      className="px-2 py-1.5 text-[11px] font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-500/40 disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          adminActionStage === 'generating' ? 'animate-spin' : ''
                        }`}
                      />
                      <span className="hidden sm:inline">Update Audio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleAdminDeleteCurrent()}
                      disabled={isBusy}
                      title="Remove saved Page audio"
                      aria-label="Remove saved Page audio"
                      className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1B1B20] text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/40 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                {batchGenerateState ? (
                  <button
                    type="button"
                    onClick={() => {
                      batchCancelRef.current = true;
                    }}
                    className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-rose-500/45 bg-rose-500/10 text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>
                      Stop ({batchGenerateState.current}/{batchGenerateState.total})
                    </span>
                  </button>
                ) : (
                  unsavedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => void handleAdminGenerateRemainingPages()}
                      disabled={isBusy}
                      title="Admin: Generate & save all remaining pages of this chapter directly into app audio bundle (0 Firestore quota)"
                      className="px-2.5 py-1.5 text-[11px] font-medium rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <HardDriveDownload className="w-3.5 h-3.5" />
                      <span>Generate All ({unsavedCount})</span>
                    </button>
                  )
                )}
              </>
            )}
          </div>
        </div>

        {/* Scrubber & Skip Controls */}
        {audioUrl && (
          <div className="flex items-center gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={() => handleSkip(-10)}
              title="Rewind 10 seconds"
              className="px-1.5 py-0.5 rounded text-[11px] font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
            >
              -10s
            </button>

            <Volume2
              className={`w-3.5 h-3.5 shrink-0 ${
                isPlaying
                  ? 'text-emerald-600 dark:text-emerald-400 animate-pulse'
                  : 'text-zinc-400'
              }`}
            />

            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={Math.min(currentTime, duration || 100)}
              onChange={handleSeek}
              aria-label={`Seek Page ${currentPage} explanation audio`}
              className="flex-1 h-1.5 accent-emerald-600 cursor-pointer"
            />

            <span className="text-[11px] font-mono tabular-nums text-zinc-600 dark:text-zinc-300 shrink-0 min-w-[74px] text-right">
              {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
            </span>

            <button
              type="button"
              onClick={() => handleSkip(10)}
              title="Forward 10 seconds"
              className="px-1.5 py-0.5 rounded text-[11px] font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
            >
              +10s
            </button>

            {audioEnded && currentPage < numPages && (
              <button
                type="button"
                onClick={() => onGoToPage(currentPage + 1)}
                className="px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-950 text-[11px] font-semibold inline-flex items-center gap-1 hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
              >
                <SkipForward className="w-3 h-3" />
                <span>Page {currentPage + 1}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {/* Positive Admin Save Notice */}
        {noticeMsg && (
          <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/[0.08] px-3 py-1.5 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{noticeMsg}</span>
          </div>
        )}

        {/* Error feedback */}
        {errorMsg && (
          <div className="rounded-lg border border-rose-500/35 bg-rose-500/[0.08] px-3 py-2 flex items-center justify-between gap-2 text-xs text-rose-700 dark:text-rose-300">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={handlePrimaryPlayPause}
              className="px-2 py-0.5 rounded border border-rose-500/40 bg-white dark:bg-zinc-900 text-rose-700 dark:text-rose-300 font-medium shrink-0 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Collapsible Synced Hinglish Transcript Read-Along Panel */}
        {showScript && activeScript && (
          <div className="rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#111114] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 max-h-52 overflow-y-auto space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Hinglish Voice Script · Page {currentPage} ({cues.length} segments)
              </span>
              {cues.length > 0 && audioUrl && (
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                  Tap any segment to jump audio &amp; PDF highlight
                </span>
              )}
            </div>

            {cues.length > 0 ? (
              <div className="space-y-1">
                {cues.map((cue, idx) => {
                  const isActive = idx === activeCueIndex;
                  return (
                    <button
                      key={`${idx}-${cue.startFrac}`}
                      type="button"
                      onClick={() => handleSeekToCue(cue)}
                      disabled={!audioUrl}
                      className={`w-full text-left rounded-md px-2.5 py-1.5 transition-colors block ${
                        audioUrl ? 'cursor-pointer' : 'cursor-default'
                      } ${
                        isActive
                          ? 'bg-amber-400/20 dark:bg-amber-400/15 text-zinc-950 dark:text-zinc-50 ring-1 ring-amber-400/60'
                          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {(cue.anchorQuote || cue.lineStart) && (
                        <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400 truncate mb-0.5">
                          {cue.lineStart
                            ? `Lines ${cue.lineStart}${
                                cue.lineEnd && cue.lineEnd !== cue.lineStart
                                  ? `–${cue.lineEnd}`
                                  : ''
                              } · `
                            : 'NCERT · '}
                          {cue.anchorQuote ? `\u201C${cue.anchorQuote}\u201D` : ''}
                        </div>
                      )}
                      <span>{cue.spokenText}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p>{activeScript}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
