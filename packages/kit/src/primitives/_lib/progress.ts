import type { CSSProperties } from "react";

/* ---------------------------------------------------------------------------------------------
 * Progress along a track: the one piece of math behind every bar that fills toward a goal (reward
 * tiers, free shipping). The caller passes its own numbers (a quantity, a subtotal) and where the
 * markers sit; nothing here decides eligibility, only how full the bar is drawn.
 * ------------------------------------------------------------------------------------------- */

/**
 * Where `value` sits on a track whose markers are evenly spaced and stand for `stops` (ascending): 0 at the
 * first stop, 1 at the last, linear between two neighbours, clamped to [0, 1]. With stops [1, 2, 4] and three
 * evenly spaced markers, 3 is halfway between the second and third marker: 0.75.
 */
export function trackFraction(value: number, stops: readonly number[]): number {
  if (!Number.isFinite(value) || stops.length < 2) return 0;
  const last = stops.length - 1;
  if (value <= stops[0]!) return 0;
  if (value >= stops[last]!) return 1;
  for (let index = 1; index <= last; index++) {
    const low = stops[index - 1]!;
    const high = stops[index]!;
    if (value <= high) return (index - 1 + (high > low ? (value - low) / (high - low) : 1)) / last;
  }
  return 1;
}

/** The style a bar's fill reads: `--_cui-progress` from 0% to 100%. */
export function fillStyle(fraction: number): CSSProperties {
  return { "--_cui-progress": `${Math.min(1, Math.max(0, fraction)) * 100}%` } as CSSProperties;
}
