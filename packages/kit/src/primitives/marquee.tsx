"use client";

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { PauseIcon, PlayIcon } from "./_lib/icons";
import { CommerceScope } from "./_lib/scope";
import "./marquee.css";

/* ---------------------------------------------------------------------------------------------
 * Marquee: a row of logos, press quotes or benefits that drifts on its own. The list is drawn twice
 * and both copies slide by one list's width, so the row never shows a seam; each copy is at least
 * as wide as the row, so a short list still fills it. The repeat is inert and hidden from assistive
 * tech, so the list is read once. The row pauses while a mouse is over it or focus is inside it, and under reduced motion it does
 * not move at all and scrolls by hand instead. `pauseButton` adds a button that stops it until pressed again, for stores that
 * want every input to stop motion that runs longer than five seconds (WCAG 2.2.2). Speed is in pixels per second, so a long list moves as fast as a short one.
 * ------------------------------------------------------------------------------------------- */

export type MarqueeLabels = { pause: string; play: string };
export const MARQUEE_LABELS: MarqueeLabels = { pause: "Pause scrolling", play: "Play scrolling" };

export type MarqueeProps = ComponentProps<"div"> & {
  /** Pixels per second. Default 40. */
  speed?: number | undefined;
  /** `forward` drifts toward the start of the line (left in English); `reverse` the other way. */
  direction?: "forward" | "reverse" | undefined;
  /** Stops while a mouse is over the row. Default true. */
  pauseOnHover?: boolean | undefined;
  /** From this viewport width (768px `md`, 1024px `lg`) the row stands still and shows the list once, wrapped and centered. */
  staticFrom?: "md" | "lg" | undefined;
  /** Draws a pause button at the end of the row. Default false. */
  pauseButton?: boolean | undefined;
  /** `start` packs the items at the start of each copy, `--cui-marquee-gap` apart, for a ticker of words. Default `around`: spread across the row. */
  pack?: "around" | "start" | undefined;
  labels?: Partial<MarqueeLabels> | undefined;
};

export function Marquee({
  speed = 40,
  direction = "forward",
  pauseOnHover = true,
  staticFrom,
  pauseButton = false,
  pack = "around",
  labels: labelsProp,
  className,
  style,
  children,
  ...props
}: MarqueeProps) {
  const labels = { ...MARQUEE_LABELS, ...labelsProp };
  const [paused, setPaused] = useState(false);
  const [duration, setDuration] = useState<number>();
  const group = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = group.current;
    if (!node || typeof ResizeObserver !== "function") return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(node).columnGap) || 0;
      const width = node.getBoundingClientRect().width + gap;
      if (width > 0) setDuration(width / Math.max(1, speed));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, [speed]);

  return (
    <CommerceScope>
      <div
        data-slot="marquee"
        part="marquee"
        data-direction={direction}
        data-paused={paused ? "" : undefined}
        data-pause-on-hover={pauseOnHover ? "" : undefined}
        data-static-from={staticFrom}
        data-pack={pack === "start" ? pack : undefined}
        // A named row is a group, so its name is read; a bare div cannot carry one.
        role={props["aria-label"] || props["aria-labelledby"] ? "group" : undefined}
        className={className}
        style={{ ...(duration ? { "--_cui-marquee-duration": `${duration.toFixed(2)}s` } : null), ...style } as CSSProperties}
        {...props}
      >
        <div data-slot="marquee-viewport" part="marquee-viewport">
          <div ref={group} data-slot="marquee-group" part="marquee-group">
            {children}
          </div>
          <div data-slot="marquee-group" part="marquee-group" data-clone="" aria-hidden="true" inert>
            {children}
          </div>
        </div>
        {pauseButton ? (
          <button
            type="button"
            data-slot="marquee-toggle"
            part="marquee-toggle"
            aria-label={paused ? labels.play : labels.pause}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        ) : null}
      </div>
    </CommerceScope>
  );
}
