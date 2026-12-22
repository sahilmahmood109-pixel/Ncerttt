import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Menu,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AudioEngineKind,
  AudioPhase,
  AudioPlayMode,
  LineWiseChapter,
  LineWiseVoiceId,
  UserLineWiseChapterState,
} from '../types/linewise';
import { SEED_LINEWISE_CHAPTERS } from '../data/linewiseSeed';
import {
  applyBlockOverridesToChapter,
  getChapterMaskStats,
  getPageMaskKeys,
  getPageMaskStats,
  stripMasksForReading,
} from '../utils/linewiseParser';
import {
  deleteLineWiseChapter,
  loadAllLineWiseChapters,
  loadLocalLineWiseProgress,
  loadUserLineWiseProgress,
  saveLineWiseChapter,
  saveLocalLineWiseProgress,
  saveUserLineWiseProgress,
} from '../utils/linewiseStorage';
import { useBackButtonLayer } from '../utils/backNavigation';
import {
  PlaybackHandle,
  buildClientStaticClipId,
  computeLineWiseTextHash,
  getLoadedStaticManifestItems,
  loadLineWiseAudioManifest,
  playLineWisePhase,
  preCacheLineWiseClips,
  prefetchLineWiseTts,
  resetLineWiseTtsCooldown,
  unlockLineWiseAudio,
} from '../utils/linewiseAudioEngine';
import { resolveApiUrl } from '../utils/apiUrl';
import { LineWiseReader } from './LineWiseReader';
import { LineWiseAudioBar } from './LineWiseAudioBar';
import { LineWiseUploadPanel } from './LineWiseUploadPanel';

interface LineWiseViewProps {
  authUser: User | null;
  isAdmin: boolean;
  onNotify?: (message: string) => void;
  onRecordApiUsage?: (usage: {
    requestId: string;
    model: string;
    subjectScope: string;
    promptTokens: number;
    outputTokens: number;
    totalTokens: number;
    latencyMs: number;
    pacificDateKey: string;
    status: 'success' | 'rate_limited' | 'error';
    httpStatus: number;
  }) => void;
}

export const LineWiseView: React.FC<LineWiseViewProps> = ({
  authUser,
  isAdmin,
  onNotify,
  onRecordApiUsage,
}) => {
  const [chapters, setChapters] = useState<LineWiseChapter[]>(() => SEED_LINEWISE_CHAPTERS);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    () => SEED_LINEWISE_CHAPTERS[0]?.chapterId || 'biology-11-ch01'
  );
  const [chapterState, setChapterState] = useState<UserLineWiseChapterState>(() =>
    loadLocalLineWiseProgress(SEED_LINEWISE_CHAPTERS[0]?.chapterId || 'biology-11-ch01')
  );

  // UI modes
  const [panelMode, setPanelMode] = useState<'reader' | 'upload'>('reader');
  const [isExtractionBusy, setIsExtractionBusy] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1280
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [hintsEnabled, setHintsEnabled] = useState(true);
  const [editMode, setEditMode] = useState(false);

  useBackButtonLayer(panelMode === 'upload', () => setPanelMode('reader'));
  useBackButtonLayer(mobileDrawerOpen, () => setMobileDrawerOpen(false));

  // Audio Tutor state (Sarvam AI primary + permanent static MP3 cache)
  const [audioTutorOn, setAudioTutorOn] = useState(false);
  const [activeAudioBlockIndex, setActiveAudioBlockIndex] = useState(0);
  const [activeAudioPhase, setActiveAudioPhase] = useState<AudioPhase>('en');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioPlayMode, setAudioPlayMode] = useState<AudioPlayMode>('en+hinglish');
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [voiceName, setVoiceName] = useState<LineWiseVoiceId>(() => {
    if (typeof window === 'undefined') return 'Kore';
    const saved = window.localStorage.getItem('kyn_linewise_voice_v1');
    if (saved === 'Kore' || saved === 'Puck' || saved === 'Zephyr' || saved === 'Charon') {
      return saved;
    }
    return 'Kore';
  });
  const [autoNextPage, setAutoNextPage] = useState(true);
  const [audioEngineKind, setAudioEngineKind] = useState<AudioEngineKind>('sarvam-ai');
  const [audioError, setAudioError] = useState<string | null>(null);
  const [manifestVersion, setManifestVersion] = useState(0);
  const [preCacheProgress, setPreCacheProgress] = useState<{ done: number; total: number } | null>(
    null
  );

  const playbackHandleRef = useRef<PlaybackHandle | null>(null);
  const preCacheAbortRef = useRef<AbortController | null>(null);
  const preAudioRevealedRef = useRef<string[] | null>(null);
  const cloudSaveTimersRef = useRef<Map<string, number>>(new Map());
  const audioRunIdRef = useRef(0);
  const lastAudioErrorToastRef = useRef(0);
  const audioStateRef = useRef({
    audioTutorOn,
    audioPlayMode,
    audioSpeed,
    voiceName,
    autoNextPage,
  });
  audioStateRef.current = { audioTutorOn, audioPlayMode, audioSpeed, voiceName, autoNextPage };

  // Load permanent static audio manifest once so already-cached Sarvam MP3s stream at 0ms
  useEffect(() => {
    void loadLineWiseAudioManifest().then(() => setManifestVersion((v) => v + 1));
  }, []);

  // Load merged chapters (Seed + Local + Cloud) on mount / auth change
  useEffect(() => {
    let active = true;
    void loadAllLineWiseChapters().then((loaded) => {
      if (!active || loaded.length === 0) return;
      setChapters(loaded);
      setActiveChapterId((prev) =>
        loaded.some((c) => c.chapterId === prev) ? prev : loaded[0].chapterId
      );
    });
    return () => {
      active = false;
    };
  }, [authUser?.uid]);

  // Load user progress & custom block overrides whenever active chapter or auth changes
  useEffect(() => {
    let active = true;
    const localImmediate = loadLocalLineWiseProgress(activeChapterId);
    setChapterState(localImmediate);

    void loadUserLineWiseProgress(activeChapterId, authUser?.uid).then((merged) => {
      if (active) {
        setChapterState(merged);
      }
    });
    return () => {
      active = false;
    };
  }, [activeChapterId, authUser?.uid]);

  const rawActiveChapter = useMemo(
    () => chapters.find((c) => c.chapterId === activeChapterId) || chapters[0],
    [chapters, activeChapterId]
  );

  // Active chapter with user's custom Edit Mode masks applied cleanly
  const activeChapter = useMemo(() => {
    if (!rawActiveChapter) return null;
    return applyBlockOverridesToChapter(rawActiveChapter, chapterState.blockOverrides);
  }, [rawActiveChapter, chapterState.blockOverrides]);

  const currentPageIndex = useMemo(() => {
    if (!activeChapter || activeChapter.pages.length === 0) return 0;
    const idx = activeChapter.pages.findIndex((p) => p.pageNo === chapterState.lastPageNo);
    return idx >= 0 ? idx : 0;
  }, [activeChapter, chapterState.lastPageNo]);

  const currentPage = activeChapter?.pages[currentPageIndex] || null;
  const revealedSet = useMemo(
    () => new Set(chapterState.revealedKeys),
    [chapterState.revealedKeys]
  );

  const chapterStats = useMemo(
    () =>
      activeChapter
        ? getChapterMaskStats(activeChapter, revealedSet)
        : { totalMasks: 0, revealedMasks: 0, percent: 0 },
    [activeChapter, revealedSet]
  );

  const pageStats = useMemo(
    () =>
      currentPage
        ? getPageMaskStats(currentPage, revealedSet)
        : { totalMasks: 0, revealedMasks: 0, percent: 0 },
    [currentPage, revealedSet]
  );

  // Per-chapter debounced cloud sync + immediate local persistence
  const pendingCloudSavesRef = useRef<
    Map<string, { state: UserLineWiseChapterState; uid: string }>
  >(new Map());
  const persistChapterState = useCallback(
    (nextState: UserLineWiseChapterState, skipCloud?: boolean) => {
      saveLocalLineWiseProgress(nextState);
      if (skipCloud || !authUser?.uid) return;
      const existingTimer = cloudSaveTimersRef.current.get(nextState.chapterId);
      if (existingTimer !== undefined) {
        window.clearTimeout(existingTimer);
      }
      const uid = authUser.uid;
      pendingCloudSavesRef.current.set(nextState.chapterId, { state: nextState, uid });
      const timerId = window.setTimeout(() => {
        cloudSaveTimersRef.current.delete(nextState.chapterId);
        const pending = pendingCloudSavesRef.current.get(nextState.chapterId);
        pendingCloudSavesRef.current.delete(nextState.chapterId);
        if (!pending) return;
        void saveUserLineWiseProgress(pending.state, pending.uid);
      }, 1100);
      cloudSaveTimersRef.current.set(nextState.chapterId, timerId);
    },
    [authUser?.uid]
  );

  useEffect(() => {
    return () => {
      for (const timerId of cloudSaveTimersRef.current.values()) {
        window.clearTimeout(timerId);
      }
      cloudSaveTimersRef.current.clear();
      const pendingSaves = Array.from(pendingCloudSavesRef.current.values());
      pendingCloudSavesRef.current.clear();
      for (const item of pendingSaves) {
        void saveUserLineWiseProgress(item.state, item.uid).catch(() => undefined);
      }
      playbackHandleRef.current?.stop();
      preCacheAbortRef.current?.abort();
    };
  }, []);

  const stopPlaybackOnly = useCallback(() => {
    audioRunIdRef.current += 1;
    playbackHandleRef.current?.stop();
    playbackHandleRef.current = null;
    setIsAudioPlaying(false);
  }, []);

  const revealAllOnPageForAudio = useCallback(
    (page: NonNullable<typeof currentPage>) => {
      const pageKeys = getPageMaskKeys(page);
      setChapterState((prev) => {
        const merged = Array.from(new Set([...prev.revealedKeys, ...pageKeys]));
        return { ...prev, revealedKeys: merged };
      });
    },
    []
  );

  const getFirstPhaseForBlock = (
    block: NonNullable<typeof currentPage>['blocks'][number],
    mode: AudioPlayMode
  ): AudioPhase => {
    if (mode === 'en') return 'en';
    if (mode === 'hinglish') {
      return block.hinglishExplain?.trim() ? 'hinglish' : 'en';
    }
    return 'en';
  };

  const getPhaseText = (
    block: NonNullable<typeof currentPage>['blocks'][number],
    phase: AudioPhase
  ): string => {
    if (phase === 'hinglish') {
      return block.hinglishExplain?.trim() || stripMasksForReading(block.text);
    }
    return stripMasksForReading(block.text);
  };

  // Core Audio Tutor block/phase runner with IndexedDB background prefetching
  const startAudioAt = useCallback(
    (
      targetChapter: LineWiseChapter,
      targetPageIdx: number,
      blockIdx: number,
      explicitPhase?: AudioPhase,
      overrideMode?: AudioPlayMode
    ) => {
      const page = targetChapter.pages[targetPageIdx];
      if (!page || page.blocks.length === 0) {
        if (audioStateRef.current.autoNextPage) {
          const nextNonEmptyIdx = targetChapter.pages.findIndex(
            (p, idx) => idx > targetPageIdx && p.blocks.length > 0
          );
          if (nextNonEmptyIdx >= 0) {
            const nextPage = targetChapter.pages[nextNonEmptyIdx];
            const nextKeys = getPageMaskKeys(nextPage);
            setChapterState((prev) => ({
              ...prev,
              lastPageNo: nextPage.pageNo,
              revealedKeys: Array.from(new Set([...prev.revealedKeys, ...nextKeys])),
            }));
            startAudioAt(targetChapter, nextNonEmptyIdx, 0, undefined, overrideMode);
            return;
          }
        }
        stopPlaybackOnly();
        return;
      }
      const clampedIdx = Math.max(0, Math.min(page.blocks.length - 1, blockIdx));
      const block = page.blocks[clampedIdx];
      const mode = overrideMode ?? audioStateRef.current.audioPlayMode;
      const phase = explicitPhase ?? getFirstPhaseForBlock(block, mode);
      const spokenText = getPhaseText(block, phase);

      playbackHandleRef.current?.stop();
      const runId = ++audioRunIdRef.current;

      setActiveAudioBlockIndex(clampedIdx);
      setActiveAudioPhase(phase);
      setIsAudioPlaying(true);

      // Prefetch upcoming phase & next block silently in background for zero-gap transitions
      const activeVoice = audioStateRef.current.voiceName;
      if (mode === 'en+hinglish' && phase === 'en' && block.hinglishExplain?.trim()) {
        prefetchLineWiseTts({
          chapterId: targetChapter.chapterId,
          blockId: block.id,
          phase: 'hinglish',
          voiceName: activeVoice,
          text: block.hinglishExplain,
        });
      }
      const nextBlock = page.blocks[clampedIdx + 1];
      if (nextBlock) {
        const nextFirstPhase = getFirstPhaseForBlock(nextBlock, mode);
        prefetchLineWiseTts({
          chapterId: targetChapter.chapterId,
          blockId: nextBlock.id,
          phase: nextFirstPhase,
          voiceName: activeVoice,
          text: getPhaseText(nextBlock, nextFirstPhase),
        });
      }

      playbackHandleRef.current = playLineWisePhase({
        chapterId: targetChapter.chapterId,
        blockId: block.id,
        phase,
        voiceName: activeVoice,
        text: spokenText,
        rate: audioStateRef.current.audioSpeed,
        onEngineResolved: (engine) => {
          if (audioRunIdRef.current === runId) {
            setAudioEngineKind(engine);
            if (
              engine === 'sarvam-ai' ||
              engine === 'sarvam-cached' ||
              engine === 'gemini-tts' ||
              engine === 'cached'
            ) {
              setAudioError(null);
            }
            if (engine === 'sarvam-ai' || engine === 'sarvam-cached') {
              setManifestVersion((v) => v + 1);
            }
          }
        },
        onEnded: () => {
          if (audioRunIdRef.current !== runId || !audioStateRef.current.audioTutorOn) {
            return;
          }
          const latestMode = audioStateRef.current.audioPlayMode;
          // Phase 1 -> Phase 2 (EN -> Hinglish)
          if (
            latestMode === 'en+hinglish' &&
            phase === 'en' &&
            block.hinglishExplain?.trim()
          ) {
            startAudioAt(targetChapter, targetPageIdx, clampedIdx, 'hinglish', latestMode);
            return;
          }

          // Advance to next block on current page
          if (clampedIdx + 1 < page.blocks.length) {
            startAudioAt(targetChapter, targetPageIdx, clampedIdx + 1, undefined, latestMode);
            return;
          }

          // End of page: auto-advance to next page if enabled
          if (
            audioStateRef.current.autoNextPage &&
            targetPageIdx + 1 < targetChapter.pages.length
          ) {
            const nextPage = targetChapter.pages[targetPageIdx + 1];
            const nextKeys = getPageMaskKeys(nextPage);
            setChapterState((prev) => ({
              ...prev,
              lastPageNo: nextPage.pageNo,
              revealedKeys: Array.from(new Set([...prev.revealedKeys, ...nextKeys])),
            }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
            startAudioAt(targetChapter, targetPageIdx + 1, 0, undefined, latestMode);
            return;
          }

          setIsAudioPlaying(false);
        },
        onError: (errMsg) => {
          if (audioRunIdRef.current !== runId) return;
          setAudioError(errMsg);
          const now = Date.now();
          if (now - lastAudioErrorToastRef.current > 15000) {
            lastAudioErrorToastRef.current = now;
            onNotify?.(`Voice error: ${errMsg}`);
          }
        },
      });
    },
    [onNotify, stopPlaybackOnly]
  );

  // Toggle Audio Tutor ON / OFF with exact mask-state snapshot & restore
  const handleToggleAudioTutor = useCallback(
    (startBlockId?: string) => {
      if (!activeChapter || !currentPage) return;

      if (!authUser) {
        onNotify?.('Login karlo cutie 🐱 — Voice sunne ke liye sign in karein.');
        window.dispatchEvent(new CustomEvent('kyn:open-auth-modal'));
        return;
      }

      if (audioTutorOn && !startBlockId) {
        stopPlaybackOnly();
        setAudioTutorOn(false);
        const snapshot = preAudioRevealedRef.current;
        preAudioRevealedRef.current = null;
        if (snapshot !== null) {
          setChapterState((prev) => {
            const restored: UserLineWiseChapterState = {
              ...prev,
              revealedKeys: snapshot,
              updatedAtIso: new Date().toISOString(),
            };
            persistChapterState(restored);
            return restored;
          });
        }
        return;
      }

      // Synchronously unlock Android WebView / mobile PWA audio within user gesture before async TTS fetch
      unlockLineWiseAudio();

      // Turning ON (or jumping straight to a block from Study Mode)
      if (!audioTutorOn) {
        preAudioRevealedRef.current = [...chapterState.revealedKeys];
        setEditMode(false);
        setAudioTutorOn(true);
        audioStateRef.current.audioTutorOn = true;
        revealAllOnPageForAudio(currentPage);
      }

      const startIdx = startBlockId
        ? Math.max(
            0,
            currentPage.blocks.findIndex((b) => b.id === startBlockId)
          )
        : 0;

      startAudioAt(activeChapter, currentPageIndex, startIdx);
    },
    [
      activeChapter,
      audioTutorOn,
      chapterState.revealedKeys,
      currentPage,
      currentPageIndex,
      persistChapterState,
      revealAllOnPageForAudio,
      startAudioAt,
      stopPlaybackOnly,
    ]
  );

  const handleSelectPage = useCallback(
    (pageNo: number) => {
      if (!activeChapter) return;
      const targetIdx = activeChapter.pages.findIndex((p) => p.pageNo === pageNo);
      if (targetIdx < 0) return;
      const targetPage = activeChapter.pages[targetIdx];

      setChapterState((prev) => {
        const nextRevealed = audioTutorOn
          ? Array.from(new Set([...prev.revealedKeys, ...getPageMaskKeys(targetPage)]))
          : prev.revealedKeys;
        const next: UserLineWiseChapterState = {
          ...prev,
          lastPageNo: pageNo,
          revealedKeys: nextRevealed,
          updatedAtIso: new Date().toISOString(),
        };
        // Avoid overwriting user's saved reveals with temporary audio-revealed masks
        if (!audioTutorOn) {
          persistChapterState(next);
        } else {
          saveLocalLineWiseProgress({
            ...next,
            revealedKeys: preAudioRevealedRef.current ?? prev.revealedKeys,
          });
        }
        return next;
      });

      setMobileDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (audioTutorOn) {
        unlockLineWiseAudio();
        startAudioAt(activeChapter, targetIdx, 0);
      }
    },
    [activeChapter, audioTutorOn, persistChapterState, startAudioAt]
  );

  const handleSelectChapter = useCallback(
    (chapterId: string) => {
      if (audioTutorOn) {
        stopPlaybackOnly();
        setAudioTutorOn(false);
        const snapshot = preAudioRevealedRef.current;
        preAudioRevealedRef.current = null;
        if (snapshot !== null) {
          saveLocalLineWiseProgress({
            ...chapterState,
            revealedKeys: snapshot,
            updatedAtIso: new Date().toISOString(),
          });
        }
      }
      if (preCacheAbortRef.current) {
        preCacheAbortRef.current.abort();
        preCacheAbortRef.current = null;
        setPreCacheProgress(null);
      }
      setEditMode(false);
      setActiveChapterId(chapterId);
      setPanelMode('reader');
      setMobileDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [audioTutorOn, chapterState, stopPlaybackOnly]
  );

  // Keyboard Left/Right navigation for pages
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (panelMode !== 'reader' || !activeChapter) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && currentPageIndex < activeChapter.pages.length - 1) {
        handleSelectPage(activeChapter.pages[currentPageIndex + 1].pageNo);
      } else if (e.key === 'ArrowLeft' && currentPageIndex > 0) {
        handleSelectPage(activeChapter.pages[currentPageIndex - 1].pageNo);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter, currentPageIndex, handleSelectPage, panelMode]);

  const handleToggleMask = useCallback(
    (maskKey: string) => {
      if (audioTutorOn) return;
      setChapterState((prev) => {
        const exists = prev.revealedKeys.includes(maskKey);
        const nextRevealed = exists
          ? prev.revealedKeys.filter((k) => k !== maskKey)
          : [...prev.revealedKeys, maskKey];
        const next: UserLineWiseChapterState = {
          ...prev,
          revealedKeys: nextRevealed,
          updatedAtIso: new Date().toISOString(),
        };
        persistChapterState(next);
        return next;
      });
    },
    [audioTutorOn, persistChapterState]
  );

  const handleRevealAllPage = useCallback(() => {
    if (!currentPage || audioTutorOn) return;
    const keys = getPageMaskKeys(currentPage);
    if (keys.length === 0) return;

    setChapterState((prev) => {
      const nextSet = new Set(prev.revealedKeys);
      for (const k of keys) nextSet.add(k);
      const next: UserLineWiseChapterState = {
        ...prev,
        revealedKeys: Array.from(nextSet),
        updatedAtIso: new Date().toISOString(),
      };
      persistChapterState(next);
      return next;
    });
  }, [audioTutorOn, currentPage, persistChapterState]);

  const handleHideAllPage = useCallback(() => {
    if (!currentPage || audioTutorOn) return;
    const keys = getPageMaskKeys(currentPage);
    if (keys.length === 0) return;

    setChapterState((prev) => {
      const nextSet = new Set(prev.revealedKeys);
      for (const k of keys) nextSet.delete(k);
      const next: UserLineWiseChapterState = {
        ...prev,
        revealedKeys: Array.from(nextSet),
        updatedAtIso: new Date().toISOString(),
      };
      persistChapterState(next);
      return next;
    });
  }, [audioTutorOn, currentPage, persistChapterState]);

  const handleUpdateBlockText = useCallback(
    (blockId: string, newRawText: string) => {
      if (!activeChapter) return;

      // Save user's custom mask override immediately
      setChapterState((prev) => {
        const nextOverrides = { ...prev.blockOverrides, [blockId]: newRawText };
        const next: UserLineWiseChapterState = {
          ...prev,
          blockOverrides: nextOverrides,
          updatedAtIso: new Date().toISOString(),
        };
        persistChapterState(next);
        return next;
      });

      // If admin, also sync the updated mask directly into the shared chapter document
      if (isAdmin && rawActiveChapter) {
        const updatedChapter: LineWiseChapter = {
          ...rawActiveChapter,
          pages: rawActiveChapter.pages.map((p) => ({
            ...p,
            blocks: p.blocks.map((b) => (b.id === blockId ? { ...b, text: newRawText } : b)),
          })),
          updatedAtIso: new Date().toISOString(),
        };
        setChapters((prev) =>
          prev.map((c) => (c.chapterId === updatedChapter.chapterId ? updatedChapter : c))
        );
        void saveLineWiseChapter(updatedChapter, { uid: authUser?.uid, isAdmin: true });
      }

      onNotify?.('Mask edit saved.');
    },
    [activeChapter, authUser?.uid, isAdmin, onNotify, persistChapterState, rawActiveChapter]
  );

  const handleChapterSavedFromUpload = useCallback((saved: LineWiseChapter) => {
    setChapters((prev) => {
      const filtered = prev.filter((c) => c.chapterId !== saved.chapterId);
      return [...filtered, saved].sort((a, b) => {
        if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
        if ((a.classLevel ?? 11) !== (b.classLevel ?? 11)) {
          return (a.classLevel ?? 11) - (b.classLevel ?? 11);
        }
        return a.chapterNumber - b.chapterNumber;
      });
    });
  }, []);

  const handleDeleteChapter = async (chapter: LineWiseChapter) => {
    if (chapter.source === 'seed') return;
    if (chapter.source === 'cloud' && !isAdmin) return;
    await deleteLineWiseChapter(chapter.chapterId, { isAdmin });
    if (isAdmin && authUser) {
      try {
        const idToken = await authUser.getIdToken();
        await fetch(resolveApiUrl(`/api/linewise/audio/${encodeURIComponent(chapter.chapterId)}`), {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });
      } catch {
        // Non-blocking audio cleanup
      }
    }
    const reloaded = await loadAllLineWiseChapters();
    setChapters(reloaded);
    if (activeChapterId === chapter.chapterId && reloaded.length > 0) {
      setActiveChapterId(reloaded[0].chapterId);
    }
    onNotify?.(`Removed ${chapter.title}.`);
  };

  // Audio bar handlers
  const handleTogglePlayPause = () => {
    if (!activeChapter || !currentPage) return;
    if (!playbackHandleRef.current) {
      unlockLineWiseAudio();
      startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex);
      return;
    }
    if (isAudioPlaying) {
      playbackHandleRef.current.pause();
      setIsAudioPlaying(false);
    } else {
      unlockLineWiseAudio();
      playbackHandleRef.current.resume();
      setIsAudioPlaying(true);
    }
  };

  const handleAudioPrevBlock = () => {
    if (!activeChapter || !currentPage || activeAudioBlockIndex <= 0) return;
    unlockLineWiseAudio();
    startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex - 1);
  };

  const handleAudioNextBlock = () => {
    if (!activeChapter || !currentPage) return;
    if (activeAudioBlockIndex < currentPage.blocks.length - 1) {
      unlockLineWiseAudio();
      startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex + 1);
    }
  };

  const handleAudioModeChange = (mode: AudioPlayMode) => {
    setAudioPlayMode(mode);
    audioStateRef.current.audioPlayMode = mode;
    if (audioTutorOn && activeChapter && currentPage) {
      unlockLineWiseAudio();
      startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex, undefined, mode);
    }
  };

  const handleAudioSpeedChange = (nextSpeed: number) => {
    setAudioSpeed(nextSpeed);
    audioStateRef.current.audioSpeed = nextSpeed;
    playbackHandleRef.current?.setRate(nextSpeed);
  };

  const handleAudioVoiceChange = (nextVoice: LineWiseVoiceId) => {
    setVoiceName(nextVoice);
    audioStateRef.current.voiceName = nextVoice;
    try {
      window.localStorage.setItem('kyn_linewise_voice_v1', nextVoice);
    } catch {
      // ignore storage errors
    }
    if (audioTutorOn && activeChapter && currentPage) {
      unlockLineWiseAudio();
      startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex);
    }
  };

  const pageAudioCacheStats = useMemo(() => {
    if (!activeChapter || !currentPage) return { cached: 0, total: 0 };
    const manifest = getLoadedStaticManifestItems();
    let total = 0;
    let cached = 0;
    for (const block of currentPage.blocks) {
      const enText = stripMasksForReading(block.text);
      if (enText.length >= 2) {
        total += 1;
        const id = buildClientStaticClipId(activeChapter.chapterId, block.id, 'en', voiceName);
        if (manifest[id] && manifest[id].textHash === computeLineWiseTextHash(enText)) {
          cached += 1;
        }
      }
      const hiText = block.hinglishExplain?.trim() || '';
      if (hiText.length >= 2) {
        total += 1;
        const id = buildClientStaticClipId(
          activeChapter.chapterId,
          block.id,
          'hinglish',
          voiceName
        );
        if (manifest[id] && manifest[id].textHash === computeLineWiseTextHash(hiText)) {
          cached += 1;
        }
      }
    }
    return { cached, total };
  }, [activeChapter, currentPage, voiceName, manifestVersion]);

  const handlePreCacheCurrentPage = async () => {
    if (!activeChapter || !currentPage || preCacheProgress) return;
    const clips: Array<{ blockId: string; phase: AudioPhase; text: string }> = [];
    for (const block of currentPage.blocks) {
      const enText = stripMasksForReading(block.text);
      if (enText.length >= 2) clips.push({ blockId: block.id, phase: 'en', text: enText });
      const hiText = block.hinglishExplain?.trim() || '';
      if (hiText.length >= 2) clips.push({ blockId: block.id, phase: 'hinglish', text: hiText });
    }
    if (clips.length === 0) return;

    const controller = new AbortController();
    preCacheAbortRef.current = controller;
    setPreCacheProgress({ done: 0, total: clips.length });

    try {
      const result = await preCacheLineWiseClips({
        chapterId: activeChapter.chapterId,
        voiceName,
        clips,
        signal: controller.signal,
        onProgress: ({ done, total }) => {
          setPreCacheProgress({ done, total });
          setManifestVersion((v) => v + 1);
        },
      });
      setManifestVersion((v) => v + 1);
      if (!controller.signal.aborted) {
        onNotify?.(
          result.failed === 0
            ? `Page ${currentPage.pageNo} permanently cached (${result.generated} generated, ${result.skipped} already saved).`
            : `Cached ${result.generated} clip(s); ${result.failed} failed — check SARVAM_API_KEY in Secrets.`
        );
      }
    } finally {
      preCacheAbortRef.current = null;
      setPreCacheProgress(null);
    }
  };

  const handleCancelPreCache = () => {
    preCacheAbortRef.current?.abort();
    preCacheAbortRef.current = null;
    setPreCacheProgress(null);
    onNotify?.('Stopped page audio caching.');
  };

  const activeAudioBlock =
    audioTutorOn && currentPage ? currentPage.blocks[activeAudioBlockIndex] || null : null;

  const chapterTopicsOutline = useMemo(() => {
    if (!activeChapter) return [] as string[];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of activeChapter.pages) {
      const t = p.topic?.trim();
      if (t && !seen.has(t.toLowerCase())) {
        seen.add(t.toLowerCase());
        list.push(t);
      }
    }
    return list;
  }, [activeChapter]);

  const shortSubjectCode = useMemo(() => {
    const subj = (activeChapter?.subject || 'Biology').trim().toUpperCase();
    if (subj.startsWith('BIO')) return 'BIO';
    if (subj.startsWith('CHEM')) return 'CHEM';
    if (subj.startsWith('PHY')) return 'PHY';
    return subj.slice(0, 6);
  }, [activeChapter?.subject]);

  const renderSidebarBody = () => (
    <div className="flex flex-col h-full">
      {/* Chapter Selector Section */}
      <div className="p-3.5 border-b border-stone-200 dark:border-zinc-800 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-zinc-500">
            Chapters ({chapters.length})
          </span>
          <button
            type="button"
            onClick={() => {
              setPanelMode('upload');
              setMobileDrawerOpen(false);
            }}
            className="text-[11px] font-medium text-stone-700 dark:text-zinc-200 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            <span>Add PDFs</span>
          </button>
        </div>

        <div className="max-h-48 overflow-y-auto space-y-1 pr-0.5">
          {chapters.map((ch) => {
            const isSelected = ch.chapterId === activeChapter?.chapterId;
            return (
              <div
                key={ch.chapterId}
                className={`group flex items-center justify-between gap-1.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                    : 'text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectChapter(ch.chapterId)}
                  className="min-w-0 flex-1 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10.5px] font-mono tabular-nums ${
                        isSelected
                          ? 'text-stone-300 dark:text-zinc-600'
                          : 'text-stone-400 dark:text-zinc-500'
                      }`}
                    >
                      Ch.{String(ch.chapterNumber).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium truncate">{ch.title}</span>
                  </div>
                  <p
                    className={`text-[10.5px] font-mono tabular-nums mt-0.5 ${
                      isSelected
                        ? 'text-stone-300 dark:text-zinc-600'
                        : 'text-stone-400 dark:text-zinc-500'
                    }`}
                  >
                    {ch.subject} · Cl.{ch.classLevel ?? 11} · {ch.pages.length}p
                  </p>
                </button>

                {(ch.source === 'local' || (isAdmin && ch.source !== 'seed')) && (
                  <button
                    type="button"
                    onClick={() => void handleDeleteChapter(ch)}
                    title="Delete extracted chapter"
                    aria-label={`Delete ${ch.title}`}
                    className={`p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer ${
                      isSelected
                        ? 'text-stone-300 hover:text-white dark:text-zinc-600 dark:hover:text-zinc-900'
                        : 'text-stone-400 hover:text-rose-600'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Page List Section */}
      {activeChapter && (
        <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-zinc-500">
              Pages ({activeChapter.pages.length})
            </span>
            <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-zinc-400">
              {chapterStats.percent}%
            </span>
          </div>

          <div className="space-y-1">
            {activeChapter.pages.map((p) => {
              const isCurrent = currentPage?.pageNo === p.pageNo;
              const stats = getPageMaskStats(p, revealedSet);
              return (
                <button
                  key={p.pageNo}
                  type="button"
                  onClick={() => handleSelectPage(p.pageNo)}
                  className={`w-full text-left rounded-lg px-2.5 py-2 border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-2xs'
                      : 'border-transparent hover:bg-stone-100/80 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                      P.{p.pageNo} · NCERT {p.ncertPage}
                    </span>
                    <span className="text-[10.5px] font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                      {stats.revealedMasks}/{stats.totalMasks}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 text-xs truncate ${
                      isCurrent
                        ? 'font-semibold text-stone-900 dark:text-zinc-100'
                        : 'text-stone-700 dark:text-zinc-300'
                    }`}
                  >
                    {p.topic}
                  </p>
                  {stats.totalMasks > 0 && (
                    <div className="mt-1.5 h-1 w-full rounded-full bg-stone-200/90 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-200"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-[#FAF9F5] dark:bg-[#111216] overflow-hidden min-h-[calc(100vh-8.5rem)] flex flex-col">
      {/* Top Editorial Header (Row 1: Menu + Chapter Title + Stepper + Audio Tutor + Study/Edit) */}
      <div className="sticky top-0 z-20 bg-[#FAF9F5]/98 dark:bg-[#13141A]/98 lg:bg-[#FAF9F5]/95 lg:dark:bg-[#13141A]/95 lg:backdrop-blur-md">
        <div className="border-b-2 border-[#EAE7E0] dark:border-zinc-800 px-3.5 sm:px-6 py-3 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Left: Menu trigger + Kicker + Chapter Title */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {panelMode === 'reader' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen((v) => !v)}
                    className="hidden lg:inline-flex h-9 w-9 rounded-xl border-2 border-b-[3px] border-[#E3E0D8] dark:border-zinc-700 border-b-[#D1CCC0] dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-[#2E2C28] dark:text-zinc-200 items-center justify-center hover:bg-[#F3F1EC] dark:hover:bg-zinc-800 active:translate-y-[1px] transition-all cursor-pointer shrink-0"
                    aria-label={sidebarOpen ? 'Hide chapters sidebar' : 'Show chapters sidebar'}
                    title={sidebarOpen ? 'Hide chapters & pages' : 'Show chapters & pages'}
                  >
                    <Menu className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(true)}
                    className="lg:hidden inline-flex h-9 w-9 rounded-xl border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[#2E2C28] dark:text-zinc-200 items-center justify-center hover:bg-[#F3F1EC] dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0 shadow-[0_1px_1px_rgba(0,0,0,0.02)]"
                    aria-label="Open chapters and pages"
                    title="Chapters & pages"
                  >
                    <Menu className="w-4 h-4" />
                  </button>
                </>
              )}

              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6B675E] dark:text-zinc-400 truncate">
                  NCERT LineWise · Class {activeChapter?.classLevel ?? 11} {shortSubjectCode}
                </p>
                <h1 className="text-[15px] sm:text-[17px] font-black tracking-tight text-[#191815] dark:text-zinc-50 truncate leading-snug">
                  {activeChapter
                    ? `Ch ${activeChapter.chapterNumber}: ${activeChapter.title}`
                    : 'NCERT LineWise'}
                </h1>
              </div>
            </div>

            {/* Right / Second-row on small mobile: Page Stepper + Audio Tutor + Study/Edit + Upload */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {panelMode === 'reader' && activeChapter && currentPage && (
                <>
                  {/* Inline Page Stepper: [ ← 1/15 → ] */}
                  <div className="inline-flex items-center h-9 rounded-xl border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
                    <button
                      type="button"
                      disabled={currentPageIndex <= 0}
                      onClick={() =>
                        handleSelectPage(activeChapter.pages[currentPageIndex - 1].pageNo)
                      }
                      aria-label="Previous page"
                      title="Previous page"
                      className="h-full px-2.5 text-[#5C5952] dark:text-zinc-300 hover:bg-[#F4F2EC] dark:hover:bg-zinc-800 disabled:opacity-35 transition-colors cursor-pointer inline-flex items-center justify-center"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-xs font-semibold tabular-nums text-[#2A2824] dark:text-zinc-100 border-x border-[#ECE9E2] dark:border-zinc-800 h-full inline-flex items-center">
                      {currentPageIndex + 1}/{activeChapter.pages.length}
                    </span>
                    <button
                      type="button"
                      disabled={currentPageIndex >= activeChapter.pages.length - 1}
                      onClick={() =>
                        handleSelectPage(activeChapter.pages[currentPageIndex + 1].pageNo)
                      }
                      aria-label="Next page"
                      title="Next page"
                      className="h-full px-2.5 text-[#5C5952] dark:text-zinc-300 hover:bg-[#F4F2EC] dark:hover:bg-zinc-800 disabled:opacity-35 transition-colors cursor-pointer inline-flex items-center justify-center"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Soft Indigo Audio Tutor Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleAudioTutor()}
                    className={`h-9 px-3.5 rounded-xl border-2 border-b-[3px] text-xs font-extrabold inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      audioTutorOn
                        ? 'bg-indigo-500 hover:bg-indigo-400 border-indigo-600 border-b-indigo-700 text-white'
                        : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 border-b-indigo-300 text-indigo-700 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 dark:border-indigo-700/70 dark:text-indigo-200'
                    }`}
                  >
                    {audioTutorOn ? (
                      <VolumeX className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{audioTutorOn ? 'Audio: ON' : 'Audio Tutor'}</span>
                  </button>

                  {/* Study | Edit Segmented Switch */}
                  <div
                    className="inline-flex items-center p-1 h-9 rounded-xl bg-[#EFECE5] dark:bg-zinc-800/90 border border-[#E5E1D8] dark:border-zinc-700/70"
                    role="group"
                    aria-label="Reading mode"
                  >
                    <button
                      type="button"
                      onClick={() => setEditMode(false)}
                      className={`h-7 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        !editMode
                          ? 'bg-white dark:bg-zinc-900 text-[#191815] dark:text-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#66625A] dark:text-zinc-400 hover:text-[#191815] dark:hover:text-zinc-200'
                      }`}
                    >
                      Study
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (audioTutorOn) {
                          handleToggleAudioTutor();
                        }
                        setEditMode(true);
                      }}
                      className={`h-7 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        editMode
                          ? 'bg-white dark:bg-zinc-900 text-[#191815] dark:text-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                          : 'text-[#66625A] dark:text-zinc-400 hover:text-[#191815] dark:hover:text-zinc-200'
                      }`}
                    >
                      Edit
                    </button>
                  </div>
                </>
              )}

              {/* Upload PDFs / Back to Reader */}
              <button
                type="button"
                onClick={() => setPanelMode((m) => (m === 'reader' ? 'upload' : 'reader'))}
                className={`h-9 px-3 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  panelMode === 'upload'
                    ? 'bg-[#191815] dark:bg-zinc-100 border-[#191815] dark:border-zinc-100 text-white dark:text-zinc-900'
                    : 'bg-white dark:bg-zinc-900 border-[#E3E0D8] dark:border-zinc-700 text-[#4B4842] dark:text-zinc-200 hover:bg-[#F4F2EC] dark:hover:bg-zinc-800'
                }`}
              >
                {panelMode === 'upload' ? (
                  <>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Reader</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>{isExtractionBusy ? 'Extracting…' : 'Upload PDFs'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Compact Emerald Progress Strip + Hints ON + Reveal All + Hide All */}
        {panelMode === 'reader' && activeChapter && currentPage && (
          <div className="border-b border-[#EAE7E0] dark:border-zinc-800 px-3.5 sm:px-6 py-2 flex flex-wrap items-center gap-x-3 gap-y-2 bg-[#FAF9F5]/95 dark:bg-[#13141A]/95">
            <div className="flex items-center gap-2.5 text-xs shrink-0">
              <span className="font-bold text-[#15803D] dark:text-emerald-400 tabular-nums whitespace-nowrap">
                Page: {pageStats.revealedMasks} / {pageStats.totalMasks}
              </span>
              <span className="h-3.5 w-px bg-[#DFDDD6] dark:bg-zinc-700" aria-hidden="true" />
              <span className="font-medium text-[#5C5952] dark:text-zinc-400 tabular-nums whitespace-nowrap">
                Chapter: {chapterStats.revealedMasks} / {chapterStats.totalMasks}
              </span>
            </div>

            {/* Horizontal Chapter Progress Bar */}
            <div
              className="flex-1 min-w-[64px] h-3 rounded-full bg-[#ECE9E2] dark:bg-zinc-800 overflow-hidden p-0.5"
              role="progressbar"
              aria-label="Chapter recall progress"
              aria-valuenow={chapterStats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="relative h-full rounded-full bg-emerald-500 transition-all duration-200 overflow-hidden"
                style={{ width: `${chapterStats.percent}%` }}
              >
                <div className="h-0.5 w-full rounded-full bg-white/35 mt-0.5" />
              </div>
            </div>

            {/* Quick Recall Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setHintsEnabled((v) => !v)}
                disabled={audioTutorOn || editMode}
                title="Toggle active-recall question hints (OFF = Hard Mode)"
                className={`h-8 px-3 rounded-xl border-2 border-b-[3px] text-xs font-extrabold active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 ${
                  hintsEnabled
                    ? 'bg-amber-100 hover:bg-amber-200 border-amber-300 border-b-amber-400 text-amber-900 dark:bg-amber-950/50 dark:border-amber-700/70 dark:text-amber-200'
                    : 'bg-white hover:bg-[#F4F2EC] border-[#E3E0D8] border-b-[#CFCAC0] text-[#4B4842] dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300'
                }`}
              >
                Hints: {hintsEnabled ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={handleRevealAllPage}
                disabled={audioTutorOn || editMode || pageStats.totalMasks === 0}
                className="h-8 px-3 rounded-xl border-2 border-b-[3px] border-emerald-300 dark:border-emerald-700/70 border-b-emerald-400 dark:border-b-emerald-800 bg-emerald-100 hover:bg-emerald-200/85 dark:bg-emerald-950/45 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
              >
                Reveal All
              </button>

              <button
                type="button"
                onClick={handleHideAllPage}
                disabled={audioTutorOn || editMode || pageStats.revealedMasks === 0}
                className="h-8 px-3 rounded-xl border-2 border-b-[3px] border-[#E3E0D8] dark:border-zinc-700 border-b-[#CFCAC0] dark:border-b-zinc-800 bg-white hover:bg-[#F4F2EC] dark:bg-zinc-900 dark:hover:bg-zinc-800 text-[#3F3D38] dark:text-zinc-200 text-xs font-extrabold active:translate-y-[1px] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
              >
                Hide All
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Keep Upload Panel mounted when running so switching back to read never aborts a batch */}
      <div className={panelMode === 'upload' ? 'p-4 sm:p-6 flex-1' : 'hidden'}>
        <div className="max-w-4xl mx-auto">
          <LineWiseUploadPanel
            existingChapters={chapters}
            authUser={authUser}
            isAdmin={isAdmin}
            onChapterSaved={handleChapterSavedFromUpload}
            onOpenChapter={handleSelectChapter}
            onNotify={onNotify}
            onExtractionBusyChange={setIsExtractionBusy}
            onRecordApiUsage={onRecordApiUsage}
          />
        </div>
      </div>

      {/* Main Reader Split Layout */}
      {panelMode === 'reader' && (
        <div className="flex-1 flex min-h-0 relative">
          {/* Desktop Collapsible Sidebar */}
          {sidebarOpen && (
            <aside className="hidden lg:flex w-64 shrink-0 border-r border-[#EAE7E0] dark:border-zinc-800 bg-[#F6F4EE] dark:bg-[#14151B] flex-col">
              {renderSidebarBody()}
            </aside>
          )}

          {/* Mobile Drawer Sidebar */}
          {mobileDrawerOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div
                className="fixed inset-0 bg-black/45"
                onClick={() => setMobileDrawerOpen(false)}
              />
              <aside className="relative z-10 w-72 max-w-[85vw] bg-[#F6F4EE] dark:bg-[#14151B] border-r border-[#EAE7E0] dark:border-zinc-800 h-full flex flex-col shadow-2xl">
                <div className="px-3.5 py-3 border-b border-[#EAE7E0] dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                    Chapters &amp; Pages
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-1 rounded-md text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
                    aria-label="Close sidebar"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 min-h-0">{renderSidebarBody()}</div>
              </aside>
            </div>
          )}

          {/* Editorial Reading Sheet Column */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Warm Paper Canvas */}
            <div className="flex-1 px-3 sm:px-8 py-4 sm:py-7">
              {activeChapter && currentPage ? (
                <div className="max-w-[46rem] mx-auto">
                  <article className="rounded-3xl border-2 border-b-[5px] border-[#EAE7E0] dark:border-zinc-800 border-b-[#D8D3C8] dark:border-b-zinc-950 bg-white dark:bg-[#16171E] px-5 py-6 sm:px-10 sm:py-9">
                    <LineWiseReader
                      chapterTitle={activeChapter.title}
                      chapterNumber={activeChapter.chapterNumber}
                      totalPages={activeChapter.pages.length}
                      pageIndex={currentPageIndex}
                      pageQuestionCount={pageStats.totalMasks}
                      chapterTopicsOutline={chapterTopicsOutline}
                      page={currentPage}
                      revealedSet={revealedSet}
                      hintsEnabled={hintsEnabled}
                      editMode={editMode}
                      audioTutorOn={audioTutorOn}
                      activeAudioBlockId={activeAudioBlock?.id || null}
                      activeAudioPhase={activeAudioPhase}
                      isAudioPlaying={isAudioPlaying}
                      onToggleMask={handleToggleMask}
                      onUpdateBlockText={handleUpdateBlockText}
                      onSelectAudioBlock={(blockId) => handleToggleAudioTutor(blockId)}
                      onListenPage={() => handleToggleAudioTutor()}
                    />
                  </article>

                  {/* Bottom Page Navigation Footer */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={currentPageIndex <= 0}
                      onClick={() =>
                        handleSelectPage(activeChapter.pages[currentPageIndex - 1].pageNo)
                      }
                      className="h-10 px-4 rounded-xl border-2 border-b-4 border-[#E3E0D8] dark:border-zinc-700 border-b-[#CFCAC0] dark:border-b-zinc-900 bg-white dark:bg-[#16171E] text-[#2C2A26] dark:text-zinc-200 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 hover:bg-[#F4F2EC] dark:hover:bg-zinc-800 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev Page</span>
                    </button>

                    <span className="text-xs font-mono font-extrabold tabular-nums text-[#6B675E] dark:text-zinc-400">
                      Page {currentPageIndex + 1} / {activeChapter.pages.length}
                    </span>

                    <button
                      type="button"
                      disabled={currentPageIndex >= activeChapter.pages.length - 1}
                      onClick={() =>
                        handleSelectPage(activeChapter.pages[currentPageIndex + 1].pageNo)
                      }
                      className="h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-4 border-b-emerald-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 transition-all cursor-pointer"
                    >
                      <span>Next Page</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-w-md mx-auto py-16 text-center space-y-3">
                  <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    No NCERT chapters loaded yet
                  </p>
                  <button
                    type="button"
                    onClick={() => setPanelMode('upload')}
                    className="h-9 px-4 rounded-lg bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload NCERT PDFs</span>
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Bottom Audio Tutor Player Bar */}
            {audioTutorOn && currentPage && (
              <LineWiseAudioBar
                activeBlock={activeAudioBlock}
                blockIndex={activeAudioBlockIndex}
                totalBlocks={currentPage.blocks.length}
                phase={activeAudioPhase}
                isPlaying={isAudioPlaying}
                playMode={audioPlayMode}
                speed={audioSpeed}
                voiceName={voiceName}
                autoNextPage={autoNextPage}
                engineKind={audioEngineKind}
                isAdmin={isAdmin}
                pageCachedCount={pageAudioCacheStats.cached}
                pageTotalClips={pageAudioCacheStats.total}
                preCacheProgress={preCacheProgress}
                audioError={audioError}
                onRetryAudio={() => {
                  if (!activeChapter || !currentPage) return;
                  resetLineWiseTtsCooldown();
                  setAudioError(null);
                  unlockLineWiseAudio();
                  startAudioAt(activeChapter, currentPageIndex, activeAudioBlockIndex);
                }}
                onTogglePlay={handleTogglePlayPause}
                onPrevBlock={handleAudioPrevBlock}
                onNextBlock={handleAudioNextBlock}
                onChangeMode={handleAudioModeChange}
                onChangeSpeed={handleAudioSpeedChange}
                onChangeVoice={handleAudioVoiceChange}
                onToggleAutoNextPage={() => setAutoNextPage((v) => !v)}
                onPreCachePage={() => void handlePreCacheCurrentPage()}
                onCancelPreCache={handleCancelPreCache}
                onClose={() => handleToggleAudioTutor()}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
