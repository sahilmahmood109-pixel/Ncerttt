/**
 * Safe, lightweight mobile micro-haptics helper.
 * Triggers subtle vibration on supported touch devices without throwing on Safari/desktop.
 */
export function triggerHaptic(pattern: number | number[] = 10): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore browsers that block vibration API calls
  }
}
