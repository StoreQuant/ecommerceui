"use client";

import { useCallback, useRef, useState } from "react";

/** Join class names, skipping empty values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** A value that is controlled when `value` is defined, and internal state otherwise. */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T | undefined;
  defaultValue: T;
  onChange?: ((value: T) => void) | undefined;
}) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const handler = useRef(onChange);
  handler.current = onChange;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      handler.current?.(next);
    },
    [controlled],
  );
  return [controlled ? value : inner, set] as const;
}
