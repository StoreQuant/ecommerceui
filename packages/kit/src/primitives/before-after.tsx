"use client";

import { useCallback, useRef, type ComponentProps, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import "./before-after.css";

/* ---------------------------------------------------------------------------------------------
 * BeforeAfter: pointer and keyboard draggable image comparison slider with ARIA slider
 * semantics and zero layout shift.
 * ------------------------------------------------------------------------------------------- */

export type BeforeAfterProps = Omit<ComponentProps<"div">, "onChange" | "defaultValue"> & {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Controlled slider position in percentage (0 to 100). */
  value?: number;
  /** Initial slider position in percentage (default 50). */
  defaultValue?: number;
  onValueChange?: (percent: number) => void;
  /** Accessible label for the comparison slider handle. */
  label?: string;
  /** Aspect ratio CSS value (default "4 / 3"). */
  aspectRatio?: string;
};

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n * 10) / 10));

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before",
  afterAlt = "After",
  beforeLabel = "Before",
  afterLabel = "After",
  value: valueProp,
  defaultValue = 50,
  onValueChange,
  label = "Before and after comparison",
  aspectRatio = "4 / 3",
  className,
  style,
  ...props
}: BeforeAfterProps) {
  const [position, setPosition] = useControllableState<number>({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPosition(clamp(pct));
    },
    [setPosition],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        setPosition(clamp(position - step));
        break;
      case "ArrowRight":
        event.preventDefault();
        setPosition(clamp(position + step));
        break;
      case "Home":
        event.preventDefault();
        setPosition(0);
        break;
      case "End":
        event.preventDefault();
        setPosition(100);
        break;
    }
  };

  return (
    <CommerceScope>
      <div
        ref={containerRef}
        data-slot="before-after"
      part="before-after"
      className={className}
      style={
        {
          "--_ec-split": `${position}%`,
          aspectRatio,
          ...(style as CSSProperties),
        } as CSSProperties
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      {...props}
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        data-slot="before-after-after"
        part="before-after-after"
      />
      <div data-slot="before-after-clip" part="before-after-clip">
        <img
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          data-slot="before-after-before"
          part="before-after-before"
        />
      </div>
      {beforeLabel ? (
        <span data-slot="before-after-tag" part="before-after-tag" data-side="before">
          {beforeLabel}
        </span>
      ) : null}
      {afterLabel ? (
        <span data-slot="before-after-tag" part="before-after-tag" data-side="after">
          {afterLabel}
        </span>
      ) : null}
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}%`}
        data-slot="before-after-handle"
        part="before-after-handle"
        onKeyDown={handleKeyDown}
      >
        <span data-slot="before-after-knob" part="before-after-knob" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
          </svg>
        </span>
      </div>
      </div>
    </CommerceScope>
  );
}
