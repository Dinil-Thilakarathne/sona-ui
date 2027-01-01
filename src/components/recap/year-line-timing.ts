import { DAYS_IN_YEAR, dayOfYear } from "./data";

/**
 * Scroll progress to day of the year. Busy weeks get more scroll than empty
 * ones; the 144 quiet days still get enough to be felt.
 */
export const yearWarpPoints = [
  [0, 0],
  [0.08, dayOfYear("01-31")],
  [0.17, dayOfYear("02-10")],
  [0.34, dayOfYear("07-02")],
  [0.47, dayOfYear("07-28")],
  [0.57, dayOfYear("08-29")],
  [0.74, dayOfYear("09-06")],
  [0.82, dayOfYear("09-30")],
  [0.89, dayOfYear("11-28")],
  [0.95, dayOfYear("12-01")],
  [1, DAYS_IN_YEAR],
] as const;

/** Share of the scene spent walking the year. The rest pulls back to show all of it. */
export const WALK_END = 0.82;
export const ZOOM_END = 0.95;
