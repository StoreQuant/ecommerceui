"use client";

import { useMemo, useRef, type ComponentProps } from "react";
import { CARD_INTERACTIVE_SELECTOR, CardContext, CardLabels, type CardContextValue } from "./_lib/card-context";
import { useChoice } from "./_lib/choice";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import "./checkbox-card.css";

/* ---------------------------------------------------------------------------------------------
 * CheckboxCard: an add-on the shopper opts into. It is a checkbox selector card with the add-on look (a compact header
 * row whose control sits on the title's line, and a divided body), so the header is still built from the selector
 * card's parts: indicator, title, description and price. These parts fill the body below it: included items, media
 * beside a `SelectorCardFeatures` list, tags. Nothing here is interactive, so a click anywhere in the body toggles the
 * card. It shares CardContext with SelectorCard instead of rendering one, which keeps primitives/ free of any import
 * from selectors/.
 * ------------------------------------------------------------------------------------------- */

export type CheckboxCardProps = Omit<ComponentProps<"div">, "onChange" | "defaultChecked" | "defaultValue"> & {
  name?: string | undefined;
  value?: string | undefined;
  checked?: boolean | undefined;
  defaultChecked?: boolean | undefined;
  onCheckedChange?: ((checked: boolean) => void) | undefined;
  disabled?: boolean | undefined;
  /** `sm` tightens the padding, for dense grids. */
  size?: "sm" | "md" | undefined;
  /** `column` stacks media above content, as in a product grid. */
  orientation?: "row" | "column";
  /** Cross-axis alignment of the row's parts. */
  align?: "start" | "center" | "end";
  /** Accessible name when the card has no title slot. */
  label?: string | undefined;
  /** The box beside the title: 20 (`sm`), 24 (`md`) or 28px (`lg`). A switch indicator keeps its own size. */
  controlSize?: "sm" | "md" | "lg" | undefined;
};

export function CheckboxCard({
  controlSize = "sm",
  name,
  value,
  checked: checkedProp,
  defaultChecked,
  onCheckedChange,
  disabled: ownDisabled,
  size = "md",
  orientation = "row",
  align = "center",
  label,
  className,
  onClick,
  children,
  ...divProps
}: CheckboxCardProps) {
  const [checked, setChecked] = useControllableState<boolean>({
    value: checkedProp,
    defaultValue: defaultChecked ?? false,
    onChange: onCheckedChange,
  });
  // Inside a disabled choice group the add-on is disabled with it, as a selector card is.
  const disabled = !!ownDisabled || !!useChoice()?.disabled;
  const control = useRef<HTMLElement | null>(null);
  const labels = CardLabels.useScope();
  const context = useMemo<CardContextValue>(
    () => ({ type: "checkbox", value, name, checked, disabled, setChecked, label, control }),
    [value, name, checked, disabled, setChecked, label],
  );
  return (
    <CommerceScope>
      <CardLabels.Provider value={labels}>
        <CardContext.Provider value={context}>
          <div
            data-slot="selector-card"
            part="selector-card"
            data-variant="checkbox-card"
            data-control-size={controlSize}
            data-value={value}
            data-size={size}
            data-orientation={orientation}
            data-align={align}
            data-checked={checked || undefined}
            data-disabled={disabled || undefined}
            className={className}
            onClick={(event) => {
              onClick?.(event);
              const target = event.target as Element;
              if (
                disabled ||
                event.defaultPrevented ||
                target.closest(CARD_INTERACTIVE_SELECTOR) ||
                target.closest("[data-slot=selector-card]") !== event.currentTarget ||
                window.getSelection()?.toString()
              )
                return;
              control.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
              control.current?.click();
            }}
            {...divProps}
          >
            {children}
          </div>
        </CardContext.Provider>
      </CardLabels.Provider>
    </CommerceScope>
  );
}

export type CheckboxCardBodyProps = ComponentProps<"div"> & {
  /** `false` runs the content to the card's edges, as an item strip does. */
  inset?: boolean | undefined;
  /** Beside media, where the text sits when it is shorter than the art: centered on it, or level with its top. */
  align?: "center" | "start" | undefined;
};

/**
 * The divided region under the header row. It takes the card's full width and stacks what is written in it; with a
 * `CheckboxCardMedia` first, up to six written parts stack beside the art. A `SelectorCardDescription` after the
 * features is a note. A `CheckboxCardItems` strip takes a body of its own; a card may hold two bodies.
 */
export function CheckboxCardBody({ inset = true, align = "center", className, ...props }: CheckboxCardBodyProps) {
  return (
    <div
      data-slot="checkbox-card-body"
      part="checkbox-card-body"
      data-inset={inset ? undefined : "false"}
      data-align={align}
      className={className}
      {...props}
    />
  );
}

/** Product art in the body. Decorative. */
export function CheckboxCardMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="checkbox-card-media" part="checkbox-card-media" aria-hidden="true" className={className} {...props} />;
}

/** A strip of the products the add-on brings, side by side with a + between them. */
export function CheckboxCardItems({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="checkbox-card-items" part="checkbox-card-items" className={className} {...props} />;
}

/** One included product. It is a size container: in a narrow column its words run closer to the line between items. */
export function CheckboxCardItem({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="checkbox-card-item" part="checkbox-card-item" className={className} {...props} />;
}

/** The item's art. Put a `CheckboxCardItemCount` inside to badge its quantity. */
export function CheckboxCardItemMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="checkbox-card-item-media" part="checkbox-card-item-media" className={className} {...props} />;
}

/** How many of the item come with the add-on. Pass the number; `label` names it for screen readers. */
export function CheckboxCardItemCount({ label = "Quantity", className, children, ...props }: ComponentProps<"span"> & { label?: string | undefined }) {
  return (
    <span data-slot="checkbox-card-item-count" part="checkbox-card-item-count" className={className} {...props}>
      <span className="cui-sr-only">{label} </span>
      {children}
    </span>
  );
}

export function CheckboxCardItemTitle({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="checkbox-card-item-title" part="checkbox-card-item-title" className={className} {...props} />;
}

/** A note under the item's title, such as its value. */
export function CheckboxCardItemNote({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="checkbox-card-item-note" part="checkbox-card-item-note" className={className} {...props} />;
}

/** A row of small pills naming what is covered. A `Badge` rendered as a list item (`render={<li />}`) joins the row. */
export function CheckboxCardTags({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="checkbox-card-tags" part="checkbox-card-tags" className={className} {...props} />;
}

export function CheckboxCardTag({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="checkbox-card-tag" part="checkbox-card-tag" className={className} {...props} />;
}
