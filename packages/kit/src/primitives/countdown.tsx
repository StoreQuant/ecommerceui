"use client";

import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Button, type ButtonProps } from "./button";
import { createLabelScope } from "./_lib/labels";
import { CommerceScope } from "./_lib/scope";
import "./countdown.css";

/* ---------------------------------------------------------------------------------------------
 * Countdown: the time left until a deadline the host has already decided. Three deadlines share
 * the parts:
 *   to={date}       a fixed moment: a sale's end
 *   to="midnight"   the end of the shopper's own day; it rolls to the next midnight and never expires
 *   duration={600}  seconds from the moment the page loads: a reservation, which `CountdownExtend` restarts
 * The server cannot know the shopper's clock, so until the first client tick every figure renders
 * its `fallback`. The root is role="timer" with aria-live="off": a screen reader reads the time on
 * request and is never interrupted each second; only the expiry is announced, by `CountdownExpired`.
 * Its `CountdownLabel` names it, so the name is written once and leaves with the label on expiry.
 * Nothing here holds stock or ends a sale: the host does, and hears `onExpire` and `onExtend`.
 * ------------------------------------------------------------------------------------------- */

export type CountdownUnit = "days" | "hours" | "minutes" | "seconds";
const UNIT_SECONDS: Record<CountdownUnit, number> = { days: 86_400, hours: 3_600, minutes: 60, seconds: 1 };
const UNIT_ORDER: readonly CountdownUnit[] = ["days", "hours", "minutes", "seconds"];
const DEFAULT_UNITS: readonly CountdownUnit[] = ["hours", "minutes", "seconds"];

/** Whole seconds left until `end`, never negative. A started second counts, so the last one reads 00:00:01. */
export function secondsLeft(end: number, now: number): number {
  return Math.max(0, Math.ceil((end - now) / 1000));
}

/** The next local midnight after `now`, as a timestamp. */
export function nextMidnight(now: number): number {
  const day = new Date(now);
  day.setHours(24, 0, 0, 0);
  return day.getTime();
}

/**
 * Splits seconds across `units`, largest first; the largest unit shown takes whatever the missing larger
 * ones would have held, so 36 hours without `days` reads 36:00:00.
 */
export function countdownParts(seconds: number, units: readonly CountdownUnit[] = DEFAULT_UNITS): { unit: CountdownUnit; value: number }[] {
  let rest = Math.max(0, Math.floor(seconds));
  return UNIT_ORDER.filter((unit) => units.includes(unit)).map((unit) => {
    const value = Math.floor(rest / UNIT_SECONDS[unit]);
    rest -= value * UNIT_SECONDS[unit];
    return { unit, value };
  });
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The figures a timer shows. A started unit counts, like a started second: the time is rounded up to the smallest
 * unit shown, so a clock without seconds reads 00:01 through its last minute and never all zeros while the offer
 * is still live. Zero arrives only with the expired line.
 */
function shownParts(seconds: number, units: readonly CountdownUnit[]) {
  const step = Math.min(UNIT_SECONDS.days, ...units.map((unit) => UNIT_SECONDS[unit]));
  return countdownParts(Math.ceil(seconds / step) * step, units);
}

type CountdownContextValue = {
  /** Seconds left; null until the first client tick. */
  remaining: number | null;
  expired: boolean;
  /**
   * A stacked timer keeps its label and figures in place, unseen, once expired: they hold the timer's box, the
   * expired line sits over its middle, and nothing under the timer moves at the moment the offer ends.
   */
  held: boolean;
  extend: (seconds?: number) => void;
};
const CountdownContext = createContext<CountdownContextValue | null>(null);

// Words can stand before and after the figures, so no one label is assumed: each registers the id it renders.
const TimerLabels = createLabelScope("Countdown");

function useCountdown(part: string) {
  const context = useContext(CountdownContext);
  if (!context) throw new Error(`<${part}> must be inside <Countdown>.`);
  return context;
}

export type CountdownProps = ComponentProps<"div"> & {
  /** The deadline: a date, a timestamp in milliseconds, or `"midnight"` for the end of the shopper's day. */
  to?: Date | number | "midnight" | undefined;
  /** Seconds from page load instead of a fixed deadline: a reservation. Ignored when `to` is set. */
  duration?: number | undefined;
  /** `inline` sets the label and the figures on one line; `stacked` puts the label above them. */
  layout?: "inline" | "stacked" | undefined;
  /** `urgency` paints the figures in the deadline color and a boxed clock's tiles in its tint; `neutral` keeps the foreground color; `inherit` adopts the parent banner's ink. */
  tone?: "neutral" | "urgency" | "inherit" | undefined;
  /** Called once when the time runs out. Never called for `"midnight"`, which rolls over. */
  onExpire?: (() => void) | undefined;
  /**
   * Called every time `CountdownExtend` is pressed, with the seconds it asks for: its `by`, else `duration`, else 0.
   * A reservation has already started again; with a fixed `to`, move the deadline here.
   */
  onExtend?: ((seconds: number) => void) | undefined;
};

/**
 * The timer. Put a `CountdownTime` or a `CountdownClock` inside, and a `CountdownExpired` for what replaces them.
 * A `CountdownLabel` inside names it; pass `aria-label` when there is none.
 */
export function Countdown({ to, duration, layout = "inline", tone = "neutral", onExpire, onExtend, className, children, ref, ...props }: CountdownProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const attach = useCallback(
    (element: HTMLDivElement | null) => {
      root.current = element;
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref],
  );
  const fixed = to === undefined || to === "midnight" ? undefined : typeof to === "number" ? to : to.getTime();
  const midnight = to === "midnight";
  // A reservation's end is set on the client, at mount or when extended; a fixed deadline is read from `to`.
  const [reservedUntil, setReservedUntil] = useState<number | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const handlers = useRef({ onExpire, onExtend });
  handlers.current = { onExpire, onExtend };
  const announced = useRef(false);
  const labels = TimerLabels.useScope();

  useEffect(() => {
    if (fixed === undefined && !midnight && duration !== undefined) setReservedUntil(Date.now() + duration * 1000);
  }, [fixed, midnight, duration]);

  const end = midnight ? "midnight" : (fixed ?? reservedUntil);
  useEffect(() => {
    if (end === null) return;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const tick = () => {
      const now = Date.now();
      const target = end === "midnight" ? nextMidnight(now) : end;
      const left = secondsLeft(target, now);
      setRemaining(left);
      if (left === 0) {
        if (!announced.current) handlers.current.onExpire?.();
        announced.current = true;
        return;
      }
      announced.current = false;
      // Wake on the next whole second of the deadline, so the figure never skips or lingers.
      timeout = setTimeout(tick, (target - now) % 1000 || 1000);
    };
    tick();
    // A background tab's timers are throttled; read the clock again when the shopper comes back.
    const resync = () => {
      if (document.visibilityState !== "visible") return;
      clearTimeout(timeout);
      tick();
    };
    document.addEventListener("visibilitychange", resync);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", resync);
    };
  }, [end]);

  const extend = useCallback(
    (seconds?: number) => {
      const added = seconds ?? duration ?? 0;
      // Only a reservation is restarted here, and it needs seconds to count. A fixed deadline is the host's to move,
      // so the press reaches `onExtend` whether or not a number came with it; with no `onExtend` nothing can move it,
      // and the focus stays on the button.
      const reservation = fixed === undefined && !midnight;
      if (reservation ? added <= 0 : !handlers.current.onExtend) return;
      if (reservation) setReservedUntil(Date.now() + added * 1000);
      // The button that was pressed leaves with the expired line; focus stays on the timer instead of falling to the page.
      const timer = root.current;
      if (timer?.contains(document.activeElement)) {
        // The timer is focusable only while it holds that focus: at rest it is no tab stop, and a click on it focuses nothing.
        if (!timer.hasAttribute("tabindex")) {
          timer.tabIndex = -1;
          const release = () => {
            // A window that loses focus blurs the timer too, and gives the focus back to it on return.
            if (document.activeElement === timer) return;
            timer.removeAttribute("tabindex");
            timer.removeEventListener("blur", release);
          };
          timer.addEventListener("blur", release);
        }
        timer.focus({ preventScroll: true });
      }
      handlers.current.onExtend?.(added);
    },
    [duration, fixed, midnight],
  );

  const expired = remaining === 0;
  return (
    <CommerceScope>
      <CountdownContext.Provider value={{ remaining, expired, held: expired && layout === "stacked", extend }}>
        <div
          ref={attach}
          role="timer"
          aria-live="off"
          aria-labelledby={labels.labelledBy}
          data-slot="countdown" part="countdown"
          data-layout={layout}
          data-tone={tone}
          data-ready={remaining !== null || undefined}
          data-expired={expired || undefined}
          className={className}
          {...props}
        >
          <TimerLabels.Provider value={labels}>{children}</TimerLabels.Provider>
        </div>
      </CountdownContext.Provider>
    </CommerceScope>
  );
}

/**
 * Words before or after the figures: “Reserved for”, “Sale ends in”. They name the timer, and they lead into the
 * time, so they leave with it once expired: “Sale ends in” never sits beside “The sale has ended”, or names it.
 * In a stacked timer they keep their place, unseen and out of the accessibility tree, so the timer keeps its height.
 */
export function CountdownLabel(props: ComponentProps<"span">) {
  // Read without `useCountdown`: a label has always rendered outside a countdown too, and still does, as words alone.
  const countdown = useContext(CountdownContext);
  if (!countdown) return <span data-slot="countdown-label" part="countdown-label" {...props} />;
  if (countdown.held) return <span data-slot="countdown-label" part="countdown-label" {...props} data-held="" aria-hidden="true" />;
  return countdown.expired ? null : <CountdownName {...props} />;
}

/** A label inside a countdown: mounted only while the time runs, so the timer is named by it exactly that long. */
function CountdownName({ id, ...props }: ComponentProps<"span">) {
  return <span id={TimerLabels.usePart("name", "CountdownLabel", id)} data-slot="countdown-label" part="countdown-label" {...props} />;
}

export type CountdownTimeProps = Omit<ComponentProps<"span">, "children"> & {
  /** Which units to show, largest first. The largest takes any overflow. */
  units?: readonly CountdownUnit[] | undefined;
  /** Shown until the first client tick, and in the server's HTML: “a few hours”. Two dashes per unit when omitted. */
  fallback?: ReactNode;
};

/** The time in one line of text, “07:12:44”, for a sentence or a strip. Hidden once expired; held, unseen, in a stacked timer. */
export function CountdownTime({ units = DEFAULT_UNITS, fallback, className, ...props }: CountdownTimeProps) {
  const { remaining, expired, held } = useCountdown("CountdownTime");
  if (expired && !held) return null;
  return (
    <span
      data-slot="countdown-time" part="countdown-time"
      data-pending={remaining === null || undefined}
      className={className}
      {...props}
      data-held={held ? "" : undefined}
      aria-hidden={held || props["aria-hidden"]}
    >
      {remaining === null
        ? // Dashes in the shape of the time to come, “--:--” for two units, so the line keeps its form when the clock starts.
          fallback === undefined
          ? countdownParts(0, units).map(() => "--").join(":")
          : fallback
        : shownParts(remaining, units).map(({ unit, value }, index) => (
            <span key={unit} data-slot="countdown-time-unit" part="countdown-time-unit" data-unit={unit}>
              {index > 0 ? <span data-slot="countdown-separator" part="countdown-separator">:</span> : null}
              {pad(value)}
            </span>
          ))}
    </span>
  );
}

export type CountdownClockProps = Omit<ComponentProps<"div">, "children"> & {
  units?: readonly CountdownUnit[] | undefined;
  /** The caption under each figure. Pass your own words to translate them. */
  labels?: Partial<Record<CountdownUnit, string>> | undefined;
  /**
   * `plain` writes figures over captions; `boxed` sets each on a square tile, the height of a control of its `size`;
   * `panel` sets the whole clock on one tile.
   */
  variant?: "plain" | "boxed" | "panel" | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  /** Boxed: `below` sets each caption under its tile, in the caption ink, so the tile holds the figure alone. Default `inside`. */
  caption?: "inside" | "below" | undefined;
  /**
   * Boxed with `caption="below"`: `square` (default) is a tile the height of a control; `fit` is a tile round the figure,
   * padded by `--cui-countdown-tile-padding`.
   */
  tile?: "square" | "fit" | undefined;
  /** `colon` (default) writes a colon between units; `none` leaves it out and spaces the units apart. */
  separator?: "colon" | "none" | undefined;
};

const UNIT_LABELS: Record<CountdownUnit, string> = { days: "Days", hours: "Hrs", minutes: "Min", seconds: "Sec" };

/** The time as a clock: a figure over a caption per unit, with colons between. Hidden once expired; held, unseen, in a stacked timer. */
export function CountdownClock({
  units = DEFAULT_UNITS,
  labels,
  variant = "plain",
  size = "md",
  caption = "inside",
  tile = "square",
  separator = "colon",
  className,
  ...props
}: CountdownClockProps) {
  const { remaining, expired, held } = useCountdown("CountdownClock");
  if (expired && !held) return null;
  // Before the first tick the units still take their places, so the clock does not change width when it starts.
  const parts = shownParts(remaining ?? 0, units);
  return (
    <div
      data-slot="countdown-clock" part="countdown-clock"
      data-variant={variant}
      data-size={size}
      data-caption={variant === "boxed" && caption === "below" ? caption : undefined}
      data-tile={variant === "boxed" && caption === "below" && tile === "fit" ? tile : undefined}
      data-separator={separator === "none" ? separator : undefined}
      data-pending={remaining === null || undefined}
      className={className}
      {...props}
      data-held={held ? "" : undefined}
      aria-hidden={held || props["aria-hidden"]}
    >
      {parts.map(({ unit, value }, index) => (
        <span key={unit} data-slot="countdown-clock-group" part="countdown-clock-group">
          {index > 0 && separator === "colon" ? (
            <span data-slot="countdown-separator" part="countdown-separator" aria-hidden="true">
              :
            </span>
          ) : null}
          <span data-slot="countdown-unit" part="countdown-unit" data-unit={unit}>
            <span data-slot="countdown-value" part="countdown-value">{remaining === null ? "--" : pad(value)}</span>
            <span data-slot="countdown-unit-label" part="countdown-unit-label">{labels?.[unit] ?? UNIT_LABELS[unit]}</span>
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * What replaces the figures when the time runs out: “Sale ended”, or a line with a `CountdownExtend`.
 * A polite live region that is in the page, empty, while the time runs, so the expiry is announced once.
 * `data-extendable` says, from the start, that the line will hold a `CountdownExtend`: the timer keeps that button's
 * height while the time runs, so nothing under it moves when the line arrives or leaves.
 */
export function CountdownExpired({ className, children, ...props }: ComponentProps<"div">) {
  const { expired } = useCountdown("CountdownExpired");
  return (
    <div
      role="status"
      data-slot="countdown-expired" part="countdown-expired"
      data-active={expired || undefined}
      data-extendable={holdsExtend(children) || undefined}
      className={className}
      {...props}
    >
      {expired ? children : null}
    </div>
  );
}

/**
 * Whether the children an expired line was given hold a `CountdownExtend`. They are read, not rendered: the line is
 * empty while the time runs. A button wrapped in a component of the host's own is not seen, and the timer then grows
 * to it on expiry.
 */
function holdsExtend(node: ReactNode): boolean {
  return Children.toArray(node).some(
    (child) => isValidElement<{ children?: ReactNode }>(child) && (child.type === CountdownExtend || holdsExtend(child.props.children)),
  );
}

export type CountdownExtendProps = ButtonProps & {
  /** Seconds to count from the press; the countdown's `duration` when omitted. With a fixed `to` it only reaches `onExtend`. */
  by?: number | undefined;
};

/** Restarts a reservation: a `Button` (`secondary`, `sm` by default) that adds `by` seconds from now. */
export function CountdownExtend({ by, variant = "secondary", size = "sm", onClick, ...props }: CountdownExtendProps) {
  const { extend } = useCountdown("CountdownExtend");
  return (
    <Button
      variant={variant}
      size={size}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) extend(by);
      }}
      {...props}
    />
  );
}
