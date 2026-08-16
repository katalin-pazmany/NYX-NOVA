export const PROCESS_STEPS = 6;

// Fraction of each step's scroll span spent holding the fully-formed digit
// before morphing into the next one, so each digit is actually legible
// rather than passed through instantaneously.
const HOLD = 0.7;

/** Which Process step (0..PROCESS_STEPS-1) the scroll position y falls in,
 *  given the section's [processTop, contactTop) scroll range. */
export function getActiveStep(y: number, processTop: number, contactTop: number): number {
  const span = contactTop - processTop;
  if (span <= 0) return 0;
  const t = Math.min(0.999999, Math.max(0, (y - processTop) / span));
  return Math.min(PROCESS_STEPS - 1, Math.floor(t * PROCESS_STEPS));
}

/** Continuous digit shape-index (3..6, matching SHAPES in shapes.ts) for the
 *  given scroll position, holding each digit before morphing to the next. */
export function getDigitShapeIndex(y: number, processTop: number, contactTop: number): number {
  const span = contactTop - processTop;
  if (span <= 0) return 3;
  const bucketWidth = span / PROCESS_STEPS;
  const rel = y - processTop;
  if (rel <= 0) return 3;
  if (rel >= span) return 3 + (PROCESS_STEPS - 1);

  const k = Math.min(PROCESS_STEPS - 1, Math.floor(rel / bucketWidth));
  const localT = (rel - k * bucketWidth) / bucketWidth;
  if (localT < HOLD || k === PROCESS_STEPS - 1) return 3 + k;
  const morphT = (localT - HOLD) / (1 - HOLD);
  return 3 + k + morphT;
}
