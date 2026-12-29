/** The visitor asked for less motion. Read when something is about to move, never at render. */
export function isMotionReduced() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
