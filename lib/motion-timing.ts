/**
 * The hero's page-load timings, shared by the sound logo and the Sound switch glyph so the
 * notes and the tok land with the motion.
 *
 * They mirror app/globals.css: `.rise` waits `--i` x RISE_STEP + RISE_OFFSET ms, and
 * `.full-stop` waits `--d` (STOP_DELAY by default), then runs `stop-in` for STOP_DURATION
 * on cubic-bezier(0.34, 1.56, 0.64, 1). That curve first reaches the baseline 37% of the
 * way through, which is when the dot touches down. When a heading's full stop is on screen,
 * the sound reads the live animation's own timing instead, so CSS stays the source of truth.
 */
export const RISE_STEP = 90
export const RISE_OFFSET = 60
export const STOP_DELAY = 700
export const STOP_DURATION = 700
export const STOP_TOUCHDOWN_SHARE = 0.37
/** 700 + 0.37 x 700, rounded: when the full stop first touches down. */
export const STOP_TOUCHDOWN = 959

/** When the nth rising word (from 0) starts to move. */
export const riseAt = (i: number) => i * RISE_STEP + RISE_OFFSET
