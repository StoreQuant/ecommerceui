"use client";

import type { ComponentProps, CSSProperties } from "react";
import { InfoIcon } from "./_lib/icons";
import { CommerceScope } from "./_lib/scope";
import { toneStyle } from "./tokens";
import "./item.css";

/**
 * A product row that is not itself a choice: a flavor with a quantity, a cart line, an included
 * gift. Parts render in the order written; `ItemHeader` and `ItemFooter` take a full line.
 * `ItemGroup` lists rows or lays them out as tiles; a "pick your pack" bundle builder is items in a
 * group, each with a `QuantityStepper` in its actions.
 */

export type ItemGroupProps = ComponentProps<"div"> & {
  /** `list` stacks rows; `grid` lays items out as tiles, whose parts stack in the order written. */
  layout?: "list" | "grid" | undefined;
  /** Most tiles per row in the grid; fewer when a tile would get narrower than `--cui-item-tile-min`. */
  columns?: 2 | 3 | 4 | undefined;
  /** `inverse` sits the items on a dark band: they take the kit's on-dark scope (`onDarkRoles`). */
  tone?: "default" | "inverse" | undefined;
  /** A list of rows with a rule between them (`--ec-rule`, else `--ec-border`) and no gap; for plain or borderless rows. */
  divided?: boolean | undefined;
};

/** A list or grid of items, announced as a group. Name it with `aria-label` or `aria-labelledby`. */
export function ItemGroup({ layout = "list", columns = 3, tone = "default", divided, className, style, ...props }: ItemGroupProps) {
  return (
    <CommerceScope>
      <div
        role="group"
        data-slot="item-group" part="item-group"
        data-layout={layout}
        data-columns={layout === "grid" ? columns : undefined}
        data-tone={tone === "inverse" ? tone : undefined}
        data-divided={divided && layout === "list" ? "" : undefined}
        className={className}
        style={{ "--_cui-item-group-columns": columns, ...toneStyle(tone, style) } as CSSProperties}
        {...props}
      />
    </CommerceScope>
  );
}
export type ItemProps = ComponentProps<"div"> & {
  variant?: "outline" | "muted" | "plain" | undefined;
  size?: "sm" | "md" | undefined;
  /** Marks the row as part of the selection, for example a flavor with a quantity above zero. */
  selected?: boolean | undefined;
  disabled?: boolean | undefined;
};
export function Item({ variant = "outline", size = "md", selected, disabled, className, ...props }: ItemProps) {
  return (
    <CommerceScope>
      <div
        data-slot="item" part="item"
        data-variant={variant}
        data-size={size}
        data-selected={selected || undefined}
        data-disabled={disabled || undefined}
        className={className}
        {...props}
      />
    </CommerceScope>
  );
}

export type ItemMediaProps = ComponentProps<"div"> & {
  /** `inset` is a thumbnail inside the row's padding; `flush` is a well down the row's leading edge, as tall as the row. */
  variant?: "inset" | "flush" | undefined;
};

/**
 * Product art. Give an image an empty `alt` when the title already names the product, and mark drawn art
 * `aria-hidden`; an `ItemInfo` inside stays reachable.
 */
export function ItemMedia({ variant = "inset", className, ...props }: ItemMediaProps) {
  return <div data-slot="item-media" part="item-media" data-variant={variant} className={className} {...props} />;
}

export type ItemInfoProps = Omit<ComponentProps<"button">, "children"> & {
  /** What the button opens, such as "Cherry Pie details". */
  label: string;
};

/**
 * A small round info button that opens the product's details. In `ItemMedia` it sits on the media's corner; written
 * in `ItemTitle` right after the name (no space between them: the button brings its own gap), it follows the name in
 * its line and stays beside the last word when the name wraps. It keeps its own `data-slot` when composed, so
 * `<DialogTrigger render={<ItemInfo label="…" />} />` stays styled.
 */
export function ItemInfo({ label, className, type = "button", ...props }: ItemInfoProps) {
  return (
    <button type={type} aria-label={label} className={className} {...props} data-slot="item-info" part="item-info">
      <InfoIcon />
    </button>
  );
}

export function ItemContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-content" part="item-content" className={className} {...props} />;
}

export function ItemTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-title" part="item-title" className={className} {...props} />;
}

export function ItemDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-description" part="item-description" className={className} {...props} />;
}

/**
 * Trailing controls or values: a quantity stepper, a price, a remove button. With a `Rating` it becomes a
 * column `--cui-item-actions-width` wide, inside the row: the control, then the rating centred under it, both in
 * the row's flow, so the row grows to hold them and keeps its padding under the rating. When its only part is an
 * `add` quantity stepper it is a column three 44px targets wide beside the text, and in a row too narrow to keep
 * a name on one line beside it, a line of its own under the text, as wide as the text.
 */
export function ItemActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-actions" part="item-actions" className={className} {...props} />;
}

export function ItemHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-header" part="item-header" className={className} {...props} />;
}

export function ItemFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-footer" part="item-footer" className={className} {...props} />;
}

export type ItemTagProps = ComponentProps<"span"> & {
  /** `top-start` (default, unchanged) or rotated vertical ribbon along the leading outer edge. */
  position?: "top-start" | "start-top" | "start-center" | "start-bottom" | undefined;
  variant?: "accent" | "sale" | "positive" | "neutral" | undefined;
};

/**
 * A small badge across the row's top edge (`top-start`, default), or a rotated vertical ribbon along the
 * leading outer edge (`start-top` | `start-center` | `start-bottom`). Placed against the `Item` wherever written.
 */
export function ItemTag({ position = "top-start", variant = "accent", className, ...props }: ItemTagProps) {
  return (
    <span
      data-slot="item-tag" part="item-tag"
      data-position={position}
      data-variant={variant}
      className={className}
      {...props}
    />
  );
}

/** Compact merchandising label stacked centered above QuantityStepper inside ItemActions (e.g. "BEST SELLER"). */
export function ItemActionLabel({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="item-action-label" part="item-action-label" className={className} {...props} />;
}
