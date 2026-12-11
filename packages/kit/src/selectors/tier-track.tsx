"use client";

import { Radio } from "@base-ui/react/radio";
import { Children, Fragment, useRef, type ComponentProps, type ReactNode } from "react";
import { ChoiceGroup, useChoice, type ChoiceGroupProps } from "../primitives/_lib/choice";
import { createLabelScope } from "../primitives/_lib/labels";
import { CommerceScope } from "../primitives/_lib/scope";
import { Badge, type BadgeProps } from "../primitives/badge";
import "./tier-track.css";

/* ---------------------------------------------------------------------------------------------
 * TierTrack: one quantity tier from stops along a line ("1 bottle · 2 bottles · 3 bottles · 4+"),
 * the line filled up to the chosen stop so a bigger tier reads as further along. A Base UI radio
 * group underneath: the form receives `name=value`, the arrows move and choose, and a disabled tier
 * is shown but never chosen. Prices arrive formatted; nothing here computes a discount.
 * ------------------------------------------------------------------------------------------- */

export type TierTrackProps = Omit<ChoiceGroupProps, "labels"> & {
  /** `panel` sits the track on a muted panel; `plain` draws it straight on the page. */
  variant?: "panel" | "plain" | undefined;
};

/** The group. Name it with `aria-label` or `aria-labelledby`, as with any radio group. */
export function TierTrack({ variant = "panel", ...props }: TierTrackProps) {
  return (
    <CommerceScope>
      <ChoiceGroup data-slot="tier-track" part="tier-track" data-variant={variant} {...props} />
    </CommerceScope>
  );
}

/** A tier's label names its stop; its note and badge describe it. */
const TierLabels = createLabelScope("TierTrackItem", ["TierTrackLabel"]);

export type TierTrackItemProps = Omit<ComponentProps<"div">, "onClick"> & {
  /** The value this tier submits. */
  value: string;
  disabled?: boolean | undefined;
};

// A click on these belongs to them, not to the tier.
const INTERACTIVE = "input, button, a, select, textarea, [role=radio], [data-cui-interactive]";

/** One tier: a column with its label above the stop and its note below. The whole column chooses it. */
export function TierTrackItem({ value, disabled: ownDisabled, className, children, ...props }: TierTrackItemProps) {
  const group = useChoice();
  const labels = TierLabels.useScope();
  const control = useRef<HTMLSpanElement | null>(null);
  const checked = group?.value === value;
  const disabled = !!ownDisabled || !!group?.disabled;
  return (
    <TierLabels.Provider value={labels}>
      <div
        data-slot="tier-track-item" part="tier-track-item"
        data-value={value}
        data-checked={checked || undefined}
        data-disabled={disabled || undefined}
        className={className}
        onClick={(event) => {
          if (disabled || (event.target as Element).closest(INTERACTIVE)) return;
          control.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
          control.current?.click();
        }}
        {...props}
      >
        {children}
        <Radio.Root
          data-slot="tier-track-stop" part="tier-track-stop"
          ref={control}
          value={value}
          disabled={disabled}
          aria-labelledby={labels.labelledBy}
          aria-describedby={labels.describedBy}
        >
          <Radio.Indicator data-slot="tier-track-mark" part="tier-track-mark" keepMounted />
        </Radio.Root>
      </div>
    </TierLabels.Provider>
  );
}

/** The tier's name above the stop, such as "2 bottles". Names the stop. */
export function TierTrackLabel({ className, id: ownId, ...props }: ComponentProps<"span">) {
  const id = TierLabels.usePart("name", "TierTrackLabel", ownId);
  return <span data-slot="tier-track-label" part="tier-track-label" className={className} {...props} id={id} />;
}

// A browser never wraps "$16.77/each" at its slash, so a column too narrow for it would cut the unit off letter by
// letter. The unit from the slash on ("/each") is a part of its own with a break allowed before it: the amount stays
// whole, and the stylesheet puts every tier's unit under its amount once the columns are too narrow for one line.
function unitAfterAmount(child: ReactNode) {
  if (typeof child !== "string") return child;
  const slash = child.indexOf("/");
  if (slash < 1) return child;
  return (
    <Fragment>
      {child.slice(0, slash)}
      <wbr />
      <span data-slot="tier-track-note-unit" part="tier-track-note-unit">{child.slice(slash)}</span>
    </Fragment>
  );
}

/** The line below the stop, usually the unit price. Describes the stop. */
export function TierTrackNote({ className, id: ownId, children, ...props }: ComponentProps<"span">) {
  const id = TierLabels.usePart("description", "TierTrackNote", ownId);
  return (
    <span data-slot="tier-track-note" part="tier-track-note" className={className} {...props} id={id}>
      {Children.map(children, unitAfterAmount)}
    </span>
  );
}

/** A badge above a tier's label, such as "Best deal", in the accent a brand sets for its highlights. Describes the stop. */
export function TierTrackBadge({ variant = "accent", size = "sm", className, id: ownId, ...props }: Omit<BadgeProps, "render">) {
  const id = TierLabels.usePart("description", "TierTrackBadge", ownId);
  return (
    <span data-slot="tier-track-badge" part="tier-track-badge">
      <Badge variant={variant} size={size} className={className} {...props} id={id} />
    </span>
  );
}
