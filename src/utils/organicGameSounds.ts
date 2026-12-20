/**
 * Lightweight, offline Web Audio feedback sounds for the Duolingo-style Organic Lab.
 * Zero external files — synthesized cleanly on the fly and safely muted when requested.
 */

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  const AudioCtx = w.AudioContext ?? w.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => undefined);
  }
  return sharedCtx;
}

function playNote(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  peak: number,
  type: OscillatorType = 'triangle',
  endFreq?: number
): void {
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
  }
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.03);
}

export function playTapSfx(muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  playNote(ctx, 520, 0, 0.055, 0.05, 'sine', 640);
}

export function playCorrectSfx(muted: boolean, combo = 1): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const boost = Math.min(combo - 1, 5) * 0.04;
  const mult = 1 + boost;
  playNote(ctx, 523.25 * mult, 0, 0.14, 0.11, 'triangle');
  playNote(ctx, 659.25 * mult, 0.08, 0.24, 0.12, 'triangle');
  if (combo >= 3) {
    playNote(ctx, 783.99 * mult, 0.15, 0.28, 0.1, 'sine');
  }
}

export function playWrongSfx(muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  playNote(ctx, 240, 0, 0.16, 0.1, 'sawtooth', 195);
  playNote(ctx, 185, 0.12, 0.22, 0.08, 'triangle', 155);
}

export function playChestSfx(muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const notes = [587.33, 739.99, 880, 1174.66];
  notes.forEach((f, idx) => {
    playNote(ctx, f, idx * 0.065, 0.28, 0.1, 'sine');
  });
}

export function playLessonCompleteSfx(muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  const fanfare = [523.25, 659.25, 783.99, 1046.5];
  fanfare.forEach((f, idx) => {
    playNote(ctx, f, idx * 0.09, idx === 3 ? 0.55 : 0.2, 0.11, 'triangle');
  });
  playNote(ctx, 1318.51, 0.28, 0.5, 0.07, 'sine');
}
