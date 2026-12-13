/**
 * 100% Original, Copyright-Free Procedural Chemistry Lab Intro Soundtrack
 * Synthesized via Web Audio API — zero external URLs, zero DMCA issues, works offline in PWA & APK.
 * Choreographed to match the 4.5s Organic Lab animated practical intro.
 */

let activeCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let stopTimer: number | null = null;
let mutedState = false;
let isPlaying = false;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

export function isOrganicIntroMusicMuted(): boolean {
  return mutedState;
}

export function ensureOrganicLabIntroMusicPlaying(): void {
  if (!isPlaying) {
    startOrganicLabIntroMusic();
  }
}

export function setOrganicIntroMusicMuted(muted: boolean): void {
  mutedState = muted;
  if (masterGain && activeCtx) {
    const now = activeCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(muted ? 0 : 0.34, now, 0.04);
  }
}

export function stopOrganicLabIntroMusic(): void {
  isPlaying = false;
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  const ctx = activeCtx;
  const gain = masterGain;
  activeCtx = null;
  masterGain = null;

  if (ctx && gain) {
    try {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
      window.setTimeout(() => {
        void ctx.close().catch(() => undefined);
      }, 220);
    } catch {
      void ctx.close().catch(() => undefined);
    }
  }
}

/**
 * Plays a warm, uplifting 4.5-second ambient science-lab synth composition
 * with Rhodes pad chords, shimmering arpeggio notes, and subtle liquid-bubble plucks.
 */
export function startOrganicLabIntroMusic(): void {
  stopOrganicLabIntroMusic();

  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    activeCtx = ctx;
    isPlaying = true;

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(mutedState ? 0 : 0.34, ctx.currentTime + 0.25);
    master.connect(ctx.destination);
    masterGain = master;

    // Gentle low-pass filter for warm lo-fi studio polish
    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(2400, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(0.7, ctx.currentTime);
    warmthFilter.connect(master);

    const t0 = ctx.currentTime + 0.04;

    // Helper: Warm soft synth voice (electric piano / glass pad)
    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      peakGain: number,
      type: OscillatorType = 'triangle',
      detune = 0
    ) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0 + startOffset);
      if (detune !== 0) osc.detune.setValueAtTime(detune, t0 + startOffset);

      env.gain.setValueAtTime(0.0001, t0 + startOffset);
      env.gain.linearRampToValueAtTime(peakGain, t0 + startOffset + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + startOffset + duration);

      osc.connect(env);
      env.connect(warmthFilter);
      osc.start(t0 + startOffset);
      osc.stop(t0 + startOffset + duration + 0.05);
    };

    // Helper: Subtle scientific flask bubble "bloop" synced to pouring/reaction
    const playBubblePop = (startFreq: number, endFreq: number, startOffset: number, vol = 0.08) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, t0 + startOffset);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + startOffset + 0.11);

      env.gain.setValueAtTime(0.0001, t0 + startOffset);
      env.gain.linearRampToValueAtTime(vol, t0 + startOffset + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + startOffset + 0.13);

      osc.connect(env);
      env.connect(master);
      osc.start(t0 + startOffset);
      osc.stop(t0 + startOffset + 0.15);
    };

    // --- BEAT 1 (0.0s - 1.5s): Entering Lab — Warm Fmaj9 ambient chord ---
    const chord1 = [174.61, 220.0, 261.63, 329.63, 392.0]; // F3, A3, C4, E4, G4
    chord1.forEach((f, idx) => {
      playTone(f, idx * 0.04, 1.85, 0.09, 'sine');
      playTone(f, idx * 0.04, 1.55, 0.035, 'triangle', 5);
    });

    // Crisp melodic lab arpeggio (0.15s -> 1.3s)
    const arp1 = [523.25, 659.25, 783.99, 659.25, 880.0]; // C5 E5 G5 E5 A5
    arp1.forEach((f, i) => {
      playTone(f, 0.18 + i * 0.22, 0.45, 0.075, 'triangle');
    });

    // --- BEAT 2 (1.35s - 2.65s): Pouring & Bubbling — Uplifting G6/9 chord + Bubbles ---
    const chord2 = [196.0, 246.94, 293.66, 329.63, 440.0]; // G3, B3, D4, E4, A4
    chord2.forEach((f, idx) => {
      playTone(f, 1.35 + idx * 0.035, 1.6, 0.085, 'sine');
      playTone(f, 1.35 + idx * 0.035, 1.4, 0.03, 'triangle', -4);
    });

    const arp2 = [587.33, 739.99, 880.0, 987.77, 1174.66]; // D5 F#5 A5 B5 D6
    arp2.forEach((f, i) => {
      playTone(f, 1.42 + i * 0.21, 0.42, 0.07, 'sine');
    });

    // Playful lab flask effervescent bubble pops during pouring & reaction
    playBubblePop(340, 620, 1.48, 0.065);
    playBubblePop(420, 790, 1.72, 0.055);
    playBubblePop(380, 720, 1.98, 0.065);
    playBubblePop(490, 910, 2.24, 0.06);
    playBubblePop(540, 1020, 2.48, 0.05);

    // --- BEAT 3 (2.65s - 4.35s): Synthesis Complete — Bright Cmaj9 Bloom & Chime ---
    const chord3 = [130.81, 261.63, 329.63, 392.0, 493.88, 587.33]; // C3, C4, E4, G4, B4, D5
    chord3.forEach((f, idx) => {
      playTone(f, 2.65 + idx * 0.03, 1.75, idx === 0 ? 0.11 : 0.08, 'sine');
      playTone(f, 2.65 + idx * 0.03, 1.55, 0.03, 'triangle', 6);
    });

    // Sparkling resolution chime
    const finale = [1046.5, 1318.51, 1567.98]; // C6, E6, G6
    finale.forEach((f, i) => {
      playTone(f, 2.75 + i * 0.12, 1.25, 0.06, 'sine');
    });

    // Smooth fade-out right before intro ends
    master.gain.setValueAtTime(mutedState ? 0 : 0.34, t0 + 3.9);
    master.gain.linearRampToValueAtTime(0.0001, t0 + 4.45);

    stopTimer = window.setTimeout(() => {
      if (isPlaying) {
        stopOrganicLabIntroMusic();
      }
    }, 4600);
  } catch {
    // Gracefully ignore if audio hardware/context is unavailable
  }
}
