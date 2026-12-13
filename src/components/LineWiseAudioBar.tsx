import React from 'react';
import {
  Check,
  Download,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  AudioEngineKind,
  AudioPhase,
  AudioPlayMode,
  LINEWISE_SARVAM_VOICES,
  LineWiseBlock,
  LineWiseVoiceId,
} from '../types/linewise';

const PLAYBACK_SPEEDS = [0.85, 1, 1.15, 1.25, 1.5] as const;

interface LineWiseAudioBarProps {
  activeBlock: LineWiseBlock | null;
  blockIndex: number;
  totalBlocks: number;
  phase: AudioPhase;
  isPlaying: boolean;
  playMode: AudioPlayMode;
  speed: number;
  voiceName: LineWiseVoiceId;
  autoNextPage: boolean;
  engineKind: AudioEngineKind;
  isAdmin: boolean;
  pageCachedCount: number;
  pageTotalClips: number;
  preCacheProgress: { done: number; total: number } | null;
  audioError?: string | null;
  onRetryAudio?: () => void;
  onTogglePlay: () => void;
  onPrevBlock: () => void;
  onNextBlock: () => void;
  onChangeMode: (mode: AudioPlayMode) => void;
  onChangeSpeed: (speed: number) => void;
  onChangeVoice: (voice: LineWiseVoiceId) => void;
  onToggleAutoNextPage: () => void;
  onPreCachePage: () => void;
  onCancelPreCache: () => void;
  onClose: () => void;
}

export const LineWiseAudioBar: React.FC<LineWiseAudioBarProps> = ({
  activeBlock,
  blockIndex,
  totalBlocks,
  phase,
  isPlaying,
  playMode,
  speed,
  voiceName,
  autoNextPage,
  engineKind,
  isAdmin,
  pageCachedCount,
  pageTotalClips,
  preCacheProgress,
  audioError,
  onRetryAudio,
  onTogglePlay,
  onPrevBlock,
  onNextBlock,
  onChangeMode,
  onChangeSpeed,
  onChangeVoice,
  onToggleAutoNextPage,
  onPreCachePage,
  onCancelPreCache,
  onClose,
}) => {
  const voiceMeta =
    LINEWISE_SARVAM_VOICES.find((v) => v.id === voiceName) ?? LINEWISE_SARVAM_VOICES[0];

  const engineLabel =
    engineKind === 'sarvam-cached'
      ? `Sarvam Cached · ${voiceMeta.shortLabel}`
      : engineKind === 'sarvam-ai'
      ? `Sarvam AI · ${voiceMeta.shortLabel}`
      : engineKind === 'cached'
      ? 'Cached Audio'
      : engineKind === 'gemini-tts'
      ? 'Gemini TTS'
      : engineKind === 'web-speech'
      ? 'en-IN Voice'
      : 'Auto-Pace';

  const isPageFullyCached = pageTotalClips > 0 && pageCachedCount >= pageTotalClips;

  return (
    <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] lg:bottom-0 z-30 border-t border-[#E7E4DD] dark:border-zinc-800 bg-[#FAF9F5] dark:bg-[#13141A] lg:bg-[#FAF9F5]/95 lg:dark:bg-[#13141A]/95 lg:backdrop-blur-md shadow-[0_-8px_24px_rgba(25,24,21,0.06)]">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-2.5 space-y-2">
        {/* Live Hinglish Explanation Caption Box */}
        {activeBlock && (
          <div className="rounded-xl border border-[#F3C969] dark:border-amber-800/50 bg-[#FEF3C7]/70 dark:bg-amber-950/30 px-3.5 py-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#92400E] dark:text-amber-300">
                <span className="inline-flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{phase === 'en' ? 'Reading EN' : 'Explaining Hinglish'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Line {blockIndex + 1}/{totalBlocks}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#92400E]/80 dark:text-amber-300/80">{engineLabel}</span>
              </div>
              <p className="mt-1 text-xs sm:text-[13px] text-[#2A2824] dark:text-zinc-200 leading-relaxed line-clamp-2">
                {activeBlock.hinglishExplain || 'Listening to NCERT block...'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-md text-[#6B675E] hover:text-[#191815] dark:text-zinc-400 dark:hover:text-zinc-100 shrink-0 cursor-pointer"
              aria-label="Turn off Audio Tutor"
              title="Turn off Audio Tutor and restore masks"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Inline voice error / diagnostics with one-tap retry */}
        {audioError && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/90 dark:bg-rose-950/40 px-3 py-1.5 flex items-center justify-between gap-2 text-[11.5px] text-rose-800 dark:text-rose-200">
            <span className="min-w-0 truncate">{audioError}</span>
            {onRetryAudio && (
              <button
                type="button"
                onClick={onRetryAudio}
                className="shrink-0 px-2 py-0.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-semibold cursor-pointer"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {/* Playback Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Transport */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrevBlock}
              disabled={blockIndex <= 0}
              className="h-9 w-9 rounded-xl border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[#3F3D38] dark:text-zinc-200 flex items-center justify-center hover:bg-[#F4F2EC] dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Previous line"
              title="Previous line"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="h-9 px-3.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
              aria-label={isPlaying ? 'Pause Audio Tutor' : 'Play Audio Tutor'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={onNextBlock}
              disabled={blockIndex >= totalBlocks - 1}
              className="h-9 w-9 rounded-xl border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[#3F3D38] dark:text-zinc-200 flex items-center justify-center hover:bg-[#F4F2EC] dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Next line"
              title="Next line"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Selector */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-[#EFECE5] dark:bg-zinc-800/90 border border-[#E5E1D8] dark:border-zinc-700/80"
            role="group"
            aria-label="Audio Tutor mode"
          >
            {(
              [
                { id: 'en+hinglish', label: 'EN + Hinglish' },
                { id: 'hinglish', label: 'Hinglish Only' },
                { id: 'en', label: 'EN Only' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeMode(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  playMode === opt.id
                    ? 'bg-white dark:bg-zinc-900 text-[#191815] dark:text-zinc-100 shadow-2xs'
                    : 'text-[#66625A] dark:text-zinc-400 hover:text-[#191815] dark:hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sarvam Voice, Speed, Auto-Next & Permanent Cache */}
          <div className="flex flex-wrap items-center gap-1.5">
            <select
              aria-label="Sarvam AI Indian voice"
              value={voiceName}
              onChange={(e) => onChangeVoice(e.target.value as LineWiseVoiceId)}
              title="Choose Sarvam AI Indian voice"
              className="h-8 px-2 rounded-lg border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[11.5px] font-medium text-[#2A2824] dark:text-zinc-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4338CA]"
            >
              {LINEWISE_SARVAM_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.shortLabel}
                </option>
              ))}
            </select>

            <select
              aria-label="Playback speed"
              value={speed}
              onChange={(e) => onChangeSpeed(Number(e.target.value))}
              className="h-8 px-2 rounded-lg border border-[#E3E0D8] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-mono tabular-nums text-[#2A2824] dark:text-zinc-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4338CA]"
            >
              {PLAYBACK_SPEEDS.map((s) => (
                <option key={s} value={s}>
                  {s.toFixed(2).replace(/\.00$/, '.0')}x
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onToggleAutoNextPage}
              className={`h-8 px-2.5 rounded-lg border text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                autoNextPage
                  ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3] dark:bg-indigo-950/60 dark:border-indigo-700/70 dark:text-indigo-200'
                  : 'bg-white dark:bg-zinc-900 text-[#5C5952] dark:text-zinc-300 border-[#E3E0D8] dark:border-zinc-700 hover:bg-[#F4F2EC] dark:hover:bg-zinc-800'
              }`}
            >
              Auto-Next: {autoNextPage ? 'ON' : 'OFF'}
            </button>

            {isAdmin && (
              preCacheProgress ? (
                <button
                  type="button"
                  onClick={onCancelPreCache}
                  title="Stop pre-caching page audio"
                  className="h-8 px-2.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-[11.5px] font-mono tabular-nums inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>
                    {preCacheProgress.done}/{preCacheProgress.total}
                  </span>
                  <Square className="w-2.5 h-2.5 fill-current" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onPreCachePage}
                  disabled={isPageFullyCached}
                  title={
                    isPageFullyCached
                      ? 'All EN + Hinglish Sarvam AI MP3s for this page are permanently cached for all students'
                      : 'Generate & permanently cache all Sarvam AI MP3s for this page (0 API cost for all future plays)'
                  }
                  className={`h-8 px-2.5 rounded-lg border text-[11.5px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer disabled:cursor-default ${
                    isPageFullyCached
                      ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300'
                      : 'border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {isPageFullyCached ? (
                    <>
                      <Check className="w-3 h-3 shrink-0" />
                      <span>Cached</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3 h-3 shrink-0" />
                      <span>
                        Cache Page{' '}
                        <span className="font-mono tabular-nums">
                          {pageCachedCount}/{pageTotalClips}
                        </span>
                      </span>
                    </>
                  )}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
