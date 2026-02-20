// ─── Shared Journey Map Configuration ────────────────────────────────────────
// Import this in every sub-component so they all share the same coordinate space.

export const ROW_VALUES  = [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5];
export const GRID_HEIGHT = 340;
export const STEP_WIDTH  = 100;
export const LEFT_AXIS_WIDTH = 36;
export const TOP_PADDING = 16;
export const SVG_HEIGHT  = GRID_HEIGHT + TOP_PADDING * 2 + 40;

/**
 * Convert a data value in the range [-5, 5] to an SVG Y coordinate.
 * 5  → TOP_PADDING          (top of grid)
 * -5 → TOP_PADDING + GRID_HEIGHT (bottom of grid)
 */
export function valueToY(val) {
  const n = parseFloat(val);
  return TOP_PADDING + ((5 - n) / 10) * GRID_HEIGHT;
}

/**
 * Return the centre X coordinate for a step at a given index.
 */
export function stepToX(index) {
  return LEFT_AXIS_WIDTH + index * STEP_WIDTH + STEP_WIDTH / 2;
}

/**
 * Given the full data array, return the total SVG width.
 */
export function totalWidth(dataLength) {
  return LEFT_AXIS_WIDTH + dataLength * STEP_WIDTH;
}

/**
 * Convert a numeric rating [-5, 5] to a human-readable label.
 *  4 to  5 → "Very Positive"
 *  2 to  3 → "Positive"
 *  1       → "Leans Positive"
 *  0       → "Neutral / Mixed"
 * -1       → "Leans Negative"
 * -2 to -3 → "Negative"
 * -4 to -5 → "Very Negative"
 */
export function ratingToLabel(val) {
  const n = parseFloat(val);
  if (n >= 4)  return 'Very Positive';
  if (n >= 2)  return 'Positive';
  if (n >= 1)  return 'Leans Positive';
  if (n === 0) return 'Neutral / Mixed';
  if (n >= -1) return 'Leans Negative';
  if (n >= -3) return 'Negative';
  return 'Very Negative';
}