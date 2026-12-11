"use client";

import { useEffect, useRef, useState } from "react";

/* ---------------------------------------------------------------------------------------------
 * Change detection for motion. Motion marks a change the shopper made: it never runs on mount,
 * so a page that loads with a value already chosen stays still. Every animated part reads its
 * changes from here rather than keeping its own "previous value" ref.
 * ------------------------------------------------------------------------------------------- */

/**
 * Runs `effect(previous, current)` after a commit in which `value` changed, never on mount. It may
 * return a cleanup, which runs before the next change or on unmount (cancel an animation there).
 */
export function useOnChange<T>(value: T, effect: (previous: T, current: T) => void | (() => void)): void {
  const previous = useRef(value);
  const latest = useRef(effect);
  latest.current = effect;
  useEffect(() => {
    const before = previous.current;
    previous.current = value;
    if (Object.is(before, value)) return;
    return latest.current(before, value) ?? undefined;
  }, [value]);
}

/** How many times `value` has changed since mount: 0 on the first render, so a keyed entrance never runs on load. */
export function useChangeCount(value: unknown): number {
  const [changes, setChanges] = useState(0);
  useOnChange(value, () => setChanges((count) => count + 1));
  return changes;
}

/** The keys present now that were absent at the last commit, in the order given; empty on mount. */
export function useEntered(keys: readonly string[]): string[] {
  const before = useRef<ReadonlySet<string>>(new Set(keys));
  const joined = keys.join("\u0000");
  useEffect(() => {
    before.current = new Set(joined ? joined.split("\u0000") : []);
  }, [joined]);
  return keys.filter((key) => !before.current.has(key));
}
