// ─── Shared Journey Map Configuration ────────────────────────────────────────

export const ROW_VALUES  = [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5];
export const GRID_HEIGHT = 340;
export const STEP_WIDTH  = 100;
export const LEFT_AXIS_WIDTH = 36;
export const TOP_PADDING = 16;
export const SVG_HEIGHT  = GRID_HEIGHT + TOP_PADDING * 2 + 40;

export function valueToY(val) {
  const n = parseFloat(val);
  return TOP_PADDING + ((5 - n) / 10) * GRID_HEIGHT;
}

export function stepToX(index) {
  return LEFT_AXIS_WIDTH + index * STEP_WIDTH + STEP_WIDTH / 2;
}

export function totalWidth(dataLength) {
  return LEFT_AXIS_WIDTH + dataLength * STEP_WIDTH;
}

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

// ── Stage color palette ───────────────────────────────────────────────────────
export const STAGE_COLORS = [
  '#EDC4A1', // Desert Sand
  '#EDCAAA', // Desert Sand 2
  '#EDCFB3', // Desert Sand 3
  '#EDD5BD', // Almond Cream
  '#EDDAC6', // Almond Cream 2
  '#EDE0CF', // Almond Cream 3
  '#EDE5D8', // Soft Linen
];

/**
 * Given journey data, return a map of stage_id → hex color.
 * Cycles through STAGE_COLORS if there are more stages than palette entries.
 */
export function buildStageColorMap(data) {
  const seen = new Map();
  let gi = 0;
  for (const d of data) {
    if (!seen.has(d.stage_id)) {
      seen.set(d.stage_id, STAGE_COLORS[gi % STAGE_COLORS.length]);
      gi++;
    }
  }
  return Object.fromEntries(seen);
}