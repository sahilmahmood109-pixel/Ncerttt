/**
 * 100% Original, Copyright-Free Procedural Biology Lab Intro Soundtrack
 * Synthesized via Web Audio API — zero external URLs, works offline in PWA & APK.
 * Choreographed to match the 4.5s Bio Lab microscopy animated intro.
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

export function isBioIntroMusicMuted(): boolean {
  return mutedState;
}

export function ensureBioLabIntroMusicPlaying(): void {
  if (!isPlaying) {
    startBioLabIntroMusic();
  }
}

export function setBioIntroMusicMuted(muted: boolean): void {
  mutedState = muted;
  if (masterGain && activeCtx) {
    const now = activeCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(muted ? 0 : 0.32, now, 0.04);
  }
}

export function stopBioLabIntroMusic(): void {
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
 * Plays an organic, luminous 4.5-second microscopy synth composition
 * with warm botanical marimba plucks, lens-focus clicks, and a Dmaj9 bloom.
 */
export function startBioLabIntroMusic(): void {
  stopBioLabIntroMusic();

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
    master.gain.linearRampToValueAtTime(mutedState ? 0 : 0.32, ctx.currentTime + 0.25);
    master.connect(ctx.destination);
    masterGain = master;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);
    filter.connect(master);

    const t0 = ctx.currentTime + 0.04;

    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      peakGain: number,
      type: OscillatorType = 'sine',
      detune = 0
    ) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0 + startOffset);
      if (detune !== 0) osc.detune.setValueAtTime(detune, t0 + startOffset);

      env.gain.setValueAtTime(0.0001, t0 + startOffset);
      env.gain.linearRampToValueAtTime(peakGain, t0 + startOffset + 0.035);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + startOffset + duration);

      osc.connect(env);
      env.connect(filter);
      osc.start(t0 + startOffset);
      osc.stop(t0 + startOffset + duration + 0.05);
    };

    const playFocusClick = (startOffset: number, freq = 680) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0 + startOffset);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t0 + startOffset + 0.06);

      env.gain.setValueAtTime(0.0001, t0 + startOffset);
      env.gain.linearRampToValueAtTime(0.065, t0 + startOffset + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + startOffset + 0.08);

      osc.connect(env);
      env.connect(master);
      osc.start(t0 + startOffset);
      osc.stop(t0 + startOffset + 0.1);
    };

    // BEAT 1 (0.0s - 1.45s): Entering Bio Lab — Calm Gmaj9 botanical pad
    const chord1 = [196.0, 246.94, 293.66, 369.99, 440.0]; // G3, B3, D4, F#4, A4
    chord1.forEach((f, idx) => {
      playTone(f, idx * 0.045, 1.85, 0.085, 'sine');
      playTone(f, idx * 0.045, 1.5, 0.03, 'triangle', 4);
    });

    const harp1 = [587.33, 739.99, 880.0, 739.99, 987.77]; // D5 F#5 A5 F#5 B5
    harp1.forEach((f, i) => {
      playTone(f, 0.16 + i * 0.21, 0.42, 0.068, 'triangle');
    });

    // BEAT 2 (1.3s - 2.65s): Focusing microscope slide — Crisp Aadd9 + tactile focus clicks
    const chord2 = [220.0, 277.18, 329.63, 493.88]; // A3, C#4, E4, B4
    chord2.forEach((f, idx) => {
      playTone(f, 1.3 + idx * 0.04, 1.55, 0.082, 'sine');
      playTone(f, 1.3 + idx * 0.04, 1.35, 0.028, 'triangle', -5);
    });

    playFocusClick(1.22, 540);
    playFocusClick(1.55, 660);
    playFocusClick(1.88, 780);
    playFocusClick(2.2, 920);

    const harp2 = [659.25, 880.0, 987.77, 1108.73, 1318.51]; // E5 A5 B5 C#6 E6
    harp2.forEach((f, i) => {
      playTone(f, 1.4 + i * 0.2, 0.38, 0.064, 'sine');
    });

    // BEAT 3 (2.6s - 4.35s): Magnified Cell & DNA Crystal Focus — Luminous Dmaj9 Resolution
    const chord3 = [146.83, 293.66, 369.99, 440.0, 554.37, 659.25]; // D3, D4, F#4, A4, C#5, E5
    chord3.forEach((f, idx) => {
      playTone(f, 2.6 + idx * 0.03, 1.75, idx === 0 ? 0.1 : 0.075, 'sine');
      playTone(f, 2.6 + idx * 0.03, 1.5, 0.028, 'triangle', 5);
    });

    const chime = [1174.66, 1479.98, 1760.0]; // D6, F#6, A6
    chime.forEach((f, i) => {
      playTone(f, 2.75 + i * 0.12, 1.2, 0.055, 'sine');
    });

    master.gain.setValueAtTime(mutedState ? 0 : 0.32, t0 + 3.9);
    master.gain.linearRampToValueAtTime(0.0001, t0 + 4.45);

    stopTimer = window.setTimeout(() => {
      if (isPlaying) {
        stopBioLabIntroMusic();
      }
    }, 4600);
  } catch {
    // Ignore if audio context is blocked or unavailable
  }
}
