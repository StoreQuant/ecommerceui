"use client";

import { Children, createContext, useContext, type ComponentProps, type CSSProperties } from "react";
import { CheckIcon } from "./_lib/icons";
import { fillStyle, trackFraction } from "./_lib/progress";
import { CommerceScope } from "./_lib/scope";
import { cn } from "./_lib/utils";
import "./reward-progress.css";

/* ---------------------------------------------------------------------------------------------
 * RewardProgress: where the shopper is on a path of steps or reward tiers. An ordered list: each
 * step is complete, current or upcoming, the current one carries aria-current="step", and the
 * caller decides every status. Three layouts share the parts:
 *   steps  numbered markers joined by connectors (checkout, order status, onboarding)
 *   tiers  large icon markers over a bar, with a label, a note and a bonus per tier
 *   meter  a muted panel: tier label above a small marker, a note below, and a best-deal badge
 * It is a display, not a control: nothing here is focusable, and nothing computes a threshold.
 * What is reached is drawn in the progress color (positive), never the selection color.
 * ------------------------------------------------------------------------------------------- */

type Layout = "steps" | "tiers" | "meter";
type Status = "complete" | "current" | "upcoming";

const RootContext = createContext<{ layout: Layout; completeLabel: string; upcomingLabel?: string | undefined }>({ layout: "steps", completeLabel: "Completed" });
const StepContext = createContext<Status>("upcoming");

export type RewardProgressProps = Omit<ComponentProps<"div">, "children"> & {
  /** `steps` joins numbered markers; `tiers` and `meter` spread one column per tier over a bar. */
  layout?: Layout | undefined;
  /** How the current step is drawn in `steps` and `tiers`: a solid `filled` marker or an `outline` ring. */
  variant?: "filled" | "outline" | undefined;
  /** Marker size in the `steps` layout. */
  size?: "sm" | "md" | "lg" | undefined;
  /**
   * Where the shopper is, in the caller's own units (`tiers` and `meter` draw a bar from it): a quantity, a
   * subtotal, a percentage. Omit it for no bar.
   */
  value?: number | undefined;
  /**
   * What each tier's marker stands for, in the units of `value`, one per step in order: `[1, 2, 3]` for bag
   * counts, `[0, 50, 100]` for a subtotal. The bar lands exactly on a marker at its stop and fills evenly between
   * two markers. Default `[0, 100]`, so a plain percentage runs from the first marker to the last.
   */
  stops?: readonly number[] | undefined;
  /**
   * Read by screen readers at a reached marker: a `complete` step, and in `tiers` and `meter` the `current` tier
   * too, which is reached as well. Say what reaching means there: “Unlocked”.
   */
  completeLabel?: string | undefined;
  /** Read by screen readers at the marker of a step still ahead: “Locked”. Nothing is read without it. */
  upcomingLabel?: string | undefined;
  children?: ComponentProps<"ol">["children"];
};

/** The root: a labelled group around the ordered list of steps. Name it with `aria-label`. */
export function RewardProgress({
  layout = "steps",
  variant = "filled",
  size = "md",
  value,
  stops = [0, 100],
  completeLabel = "Completed",
  upcomingLabel,
  className,
  style,
  children,
  ...props
}: RewardProgressProps) {
  const bar = layout !== "steps" && value !== undefined;
  // Tiers share the width when the container cannot hold every tier at the tier width; the bar is inset to match.
  // A step's label wraps inside the room its count leaves it. toArray drops the empty nodes a conditional tier
  // leaves behind, which Children.count would count as a tier.
  const tiers = { "--_cui-reward-progress-count": Children.toArray(children).length } as CSSProperties;
  return (
    <CommerceScope>
      <RootContext.Provider value={{ layout, completeLabel, upcomingLabel }}>
        <div
          role="group"
          data-slot="reward-progress" part="reward-progress"
          data-layout={layout}
          data-variant={variant}
          data-size={size}
          className={className}
          style={{ ...tiers, ...style }}
          {...props}
        >
          {bar ? (
            <span data-slot="reward-progress-bar" part="reward-progress-bar" aria-hidden="true">
              <span data-slot="reward-progress-fill" part="reward-progress-fill" style={fillStyle(trackFraction(value, stops))} />
            </span>
          ) : null}
          {/* role="list": an ol without list markers is not announced as a list by Safari and VoiceOver. */}
          <ol role="list" data-slot="reward-progress-list" part="reward-progress-list">{children}</ol>
        </div>
      </RootContext.Provider>
    </CommerceScope>
  );
}

export type RewardProgressStepProps = ComponentProps<"li"> & {
  /** `complete` steps show a check (steps layout); `current` is the one the shopper is on. */
  status?: Status | undefined;
};

/** One step or tier: a marker with any of label, note, bonus and badge, in the order they show (the meter puts its label above the marker). */
export function RewardProgressStep({ status = "upcoming", className, ...props }: RewardProgressStepProps) {
  return (
    <StepContext.Provider value={status}>
      <li
        data-slot="reward-progress-step" part="reward-progress-step"
        data-status={status}
        aria-current={status === "current" ? "step" : undefined}
        className={className}
        {...props}
      />
    </StepContext.Provider>
  );
}

/**
 * The circle. In `steps` its children are the step number, swapped for a check once the step is
 * complete; in `tiers` they are the caller's own icon (a lock, an open lock); in `meter` it takes
 * none: a ring that fills once reached.
 */
export function RewardProgressMarker({ className, children, ...props }: ComponentProps<"span">) {
  const { layout, completeLabel, upcomingLabel } = useContext(RootContext);
  const status = useContext(StepContext);
  // A current tier is reached too (it is drawn like one); a current step in `steps` is not yet complete.
  const reached = status === "complete" || (status === "current" && layout !== "steps");
  const state = reached ? completeLabel : status === "upcoming" ? upcomingLabel : undefined;
  return (
    <span data-slot="reward-progress-marker" part="reward-progress-marker" className={className} {...props}>
      {children != null ? <span data-slot="reward-progress-marker-content" part="reward-progress-marker-content">{children}</span> : null}
      {layout === "steps" ? (
        <span data-slot="reward-progress-check" part="reward-progress-check" aria-hidden="true">
          <CheckIcon />
        </span>
      ) : null}
      {state ? <span className="cui-sr-only">{state}</span> : null}
    </span>
  );
}

export type RewardProgressLabelProps = ComponentProps<"span"> & {
  /** Keep the name for screen readers and draw nothing: a step whose marker has no number still needs a name. */
  visuallyHidden?: boolean | undefined;
};

/** The step's name: “Shipping”, “2 Bags”. */
export function RewardProgressLabel({ visuallyHidden = false, className, ...props }: RewardProgressLabelProps) {
  return <span data-slot="reward-progress-label" part="reward-progress-label" className={cn(visuallyHidden && "cui-sr-only", className) || undefined} {...props} />;
}

/** A quiet line under the label, usually the tier's price: “$29.95/ea”. */
export function RewardProgressNote({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="reward-progress-note" part="reward-progress-note" className={className} {...props} />;
}

/** What the tier adds: “+ 2 free gifts”. */
export function RewardProgressBonus({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="reward-progress-bonus" part="reward-progress-bonus" className={className} {...props} />;
}

/** A callout over its tier, on the accent fill: “Best deal”. It stands above a `tiers` marker and above a `meter` tier's label, inside the panel. */
export function RewardProgressBadge({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="reward-progress-badge" part="reward-progress-badge" className={className} {...props} />;
}
