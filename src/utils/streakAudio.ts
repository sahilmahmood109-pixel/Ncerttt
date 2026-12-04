import kbc7CroreUrl from '../assets/sounds/7-crore-kbc.mp3';
import animeWowUrl from '../assets/sounds/anime-wow.mp3';
import cidUrl from '../assets/sounds/cid.mp3';
import depressionIndianUrl from '../assets/sounds/depression-indian.mp3';

export type StreakSoundKey = 'kbc7Crore' | 'animeWow' | 'cid' | 'depression';

const SOUND_URLS: Record<StreakSoundKey, string> = {
  kbc7Crore: kbc7CroreUrl,
  animeWow: animeWowUrl,
  cid: cidUrl,
  depression: depressionIndianUrl,
};

const SFX_STORAGE_KEY = 'kyn_practice_sfx_enabled';

let audioCtx: AudioContext | null = null;
const decodedBuffers: Partial<Record<StreakSoundKey, AudioBuffer>> = {};
const bufferPromises: Partial<Record<StreakSoundKey, Promise<AudioBuffer | null>>> = {};
let activeSourceNode: AudioBufferSourceNode | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let unlocked = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (audioCtx) return audioCtx;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  try {
    audioCtx = new Ctx();
    return audioCtx;
  } catch {
    return null;
  }
}

async function loadDecodedBuffer(key: StreakSoundKey): Promise<AudioBuffer | null> {
  if (decodedBuffers[key]) return decodedBuffers[key]!;
  if (bufferPromises[key]) return bufferPromises[key]!;

  const promise = (async (): Promise<AudioBuffer | null> => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return null;
      const res = await fetch(SOUND_URLS[key]);
      if (!res.ok) return null;
      const arrayBuffer = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
      decodedBuffers[key] = decoded;
      return decoded;
    } catch {
      return null;
    }
  })();

  bufferPromises[key] = promise;
  return promise;
}

export function loadSfxEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SFX_STORAGE_KEY);
    if (raw === null) return true;
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function saveSfxEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SFX_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

/**
 * Unlocks Web Audio on mobile browsers (Android Chrome / iOS Safari / iframes)
 * synchronously inside a user gesture and preloads decoded buffers.
 */
export function unlockStreakAudio(): void {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    if (!unlocked) {
      unlocked = true;
      try {
        const silent = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silent;
        src.connect(ctx.destination);
        src.start(0);
      } catch {
        // Ignore silent unlock error
      }
    }
  }
  preloadStreakSounds();
}

export function preloadStreakSounds(): void {
  if (typeof window === 'undefined') return;
  (Object.keys(SOUND_URLS) as StreakSoundKey[]).forEach((key) => {
    void loadDecodedBuffer(key);
  });
}

export function stopStreakSound(): void {
  if (activeSourceNode) {
    try {
      activeSourceNode.stop();
      activeSourceNode.disconnect();
    } catch {
      // Already stopped
    }
    activeSourceNode = null;
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore reset errors
    }
    activeHtmlAudio = null;
  }
}

function playBufferOnContext(ctx: AudioContext, buffer: AudioBuffer): void {
  stopStreakSound();
  try {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.9;
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.onended = () => {
      if (activeSourceNode === source) {
        activeSourceNode = null;
      }
    };
    activeSourceNode = source;
    source.start(0);
  } catch {
    // Ignore playback errors
  }
}

export function playStreakSound(key: StreakSoundKey): void {
  if (typeof window === 'undefined') return;
  stopStreakSound();

  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  // Fast path: already-decoded Web Audio buffer (instant & immune to mobile autoplay quirks)
  const cached = decodedBuffers[key];
  if (ctx && cached) {
    playBufferOnContext(ctx, cached);
    return;
  }

  // Fallback path 1: synchronous HTMLAudioElement inside user gesture
  if (typeof Audio !== 'undefined') {
    try {
      const audio = new Audio(SOUND_URLS[key]);
      audio.volume = 0.9;
      audio.preload = 'auto';
      activeHtmlAudio = audio;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Fallback path 2: decode and play on unlocked AudioContext
          if (ctx) {
            void loadDecodedBuffer(key).then((buf) => {
              if (buf) playBufferOnContext(ctx, buf);
            });
          }
        });
      }
      // Warm decoded buffer in background for next trigger
      void loadDecodedBuffer(key);
      return;
    } catch {
      // Continue to AudioContext fallback
    }
  }

  if (ctx) {
    void loadDecodedBuffer(key).then((buf) => {
      if (buf) playBufferOnContext(ctx, buf);
    });
  }
}

export interface StreakTrackerState {
  correctStreak: number;
  wrongStreak: number;
  /** Rolling window of up to last 10 answered outcomes (true = correct, false = wrong) */
  recentWindow: boolean[];
}

export function createInitialStreakState(): StreakTrackerState {
  return {
    correctStreak: 0,
    wrongStreak: 0,
    recentWindow: [],
  };
}

/**
 * Evaluates the next answer outcome and returns the updated streak state
 * along with whichever sound effect (if any) should trigger:
 * - 3 consecutive correct -> 'kbc7Crore'
 * - 5 consecutive correct (and every 5th thereafter) -> 'animeWow'
 * - 5 wrong within any 10-question window -> 'depression'
 * - 3 consecutive wrong -> 'cid'
 */
export function evaluateStreakAnswer(
  prev: StreakTrackerState,
  isCorrect: boolean
): { next: StreakTrackerState; sound: StreakSoundKey | null } {
  const recentWindow = [...prev.recentWindow, isCorrect];
  if (recentWindow.length > 10) {
    recentWindow.shift();
  }

  if (isCorrect) {
    const correctStreak = prev.correctStreak + 1;
    let sound: StreakSoundKey | null = null;
    if (correctStreak === 3) {
      sound = 'kbc7Crore';
    } else if (correctStreak >= 5 && correctStreak % 5 === 0) {
      sound = 'animeWow';
    }
    return {
      next: {
        correctStreak,
        wrongStreak: 0,
        recentWindow,
      },
      sound,
    };
  }

  const wrongStreak = prev.wrongStreak + 1;
  const wrongInWindow = recentWindow.filter((ok) => !ok).length;

  if (wrongInWindow >= 5) {
    return {
      next: {
        correctStreak: 0,
        wrongStreak,
        // Reset rolling window after firing so it won't spam on consecutive wrongs
        recentWindow: [],
      },
      sound: 'depression',
    };
  }

  let sound: StreakSoundKey | null = null;
  if (wrongStreak > 0 && wrongStreak % 3 === 0) {
    sound = 'cid';
  }

  return {
    next: {
      correctStreak: 0,
      wrongStreak,
      recentWindow,
    },
    sound,
  };
}
