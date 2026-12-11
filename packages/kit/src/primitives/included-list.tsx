"use client";

import { Children, isValidElement, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { CheckIcon, CloseIcon } from "./_lib/icons";
import { CommerceScope } from "./_lib/scope";
import "./included-list.css";

/* ---------------------------------------------------------------------------------------------
 * IncludedList: what the shopper gets, as a real list. `checks` is a row per thing with a check
 * in front and an optional value at the end of its first line; `chips` is the same things as pills that wrap, for
 * the gifts under an offer's headline. It states what the host passes: nothing here decides what
 * an order includes. For rows with product art, use `Item` instead.
 * ------------------------------------------------------------------------------------------- */

export type IncludedListProps = ComponentProps<"ul"> & {
  /** `checks` stacks rows with a check in front; `chips` wraps pills. */
  variant?: "checks" | "chips" | undefined;
  /** Where chips sit on their line. Centered check rows sit in the middle as one block as wide as its longest row, so the checks stay in line. */
  align?: "start" | "center" | undefined;
  /** How many columns check rows sit in, at most. Two stack into one when each would be narrower than `--cui-included-list-column-min` (176px). Centered columns stack when the list is under 376px, which is two columns of that token's default and their gap, whatever the token is set to. */
  columns?: 1 | 2 | undefined;
  /**
   * `plain` draws a bare, heavier tick in a wider gutter at body size, with no disc behind it (its colour
   * `--cui-included-list-check-fg`). Default `disc`: a small tick on a round disc, `--cui-included-list-check-bg/-fg`
   * (the positive pair by default).
   */
  mark?: "disc" | "plain" | undefined;
  /** What an excluded row strikes through: `row`, its label and value (default), or `value`, the value alone. */
  strike?: "row" | "value" | undefined;
};

/** The list. Name it with `aria-label` (“What's included”) or `aria-labelledby` a heading. */
export function IncludedList({ variant = "checks", align = "start", columns = 1, mark = "disc", strike = "row", className, style, ...props }: IncludedListProps) {
  return (
    <CommerceScope>
      <ul
        // Safari drops list semantics from a list without markers; the role keeps the item count announced.
        role="list"
        data-slot="included-list" part="included-list"
        data-variant={variant}
        data-align={align}
        data-columns={columns}
        data-mark={mark === "plain" ? mark : undefined}
        data-strike={strike === "row" ? undefined : strike}
        className={className}
        style={{ "--_cui-included-list-columns": columns, ...style } as CSSProperties}
        {...props}
      />
    </CommerceScope>
  );
}

export type IncludedListItemProps = ComponentProps<"li"> & {
  /** Draw the check in front. On by default for `checks`; pass `true` to a chip to add it. A check row with `false` keeps the check's room beside rows that have one. */
  check?: boolean | undefined;
  /** `excluded`: a thing this plan does not include, drawn with a cross in place of the check and its label and value struck through. */
  state?: "included" | "excluded" | undefined;
  /** Read before an excluded row's words, since a strike-through is not announced. Default “Not included:”. */
  excludedLabel?: string | undefined;
};

/** The parts with a place of their own in the row; everything else is the item's words. */
function isPlaced(child: ReactNode) {
  return isValidElement(child) && (child.type === IncludedListValue || child.type === IncludedListDescription);
}

/** One thing the shopper gets. Text, with an optional `IncludedListValue` and `IncludedListDescription` as direct children. */
export function IncludedListItem({ check, state = "included", excludedLabel = "Not included:", className, children, ...props }: IncludedListItemProps) {
  // The words stay one run of text (inline markup included), so they wrap beside the value instead of pushing it down.
  const parts = Children.toArray(children);
  const excluded = state === "excluded";
  return (
    <li
      data-slot="included-list-item"
      part="included-list-item"
      data-check={check === undefined ? undefined : String(check)}
      data-state={excluded ? state : undefined}
      className={className}
      {...props}
    >
      <span data-slot="included-list-check" part="included-list-check" aria-hidden="true">
        {excluded ? <CloseIcon weight={2} /> : <CheckIcon />}
      </span>
      <span data-slot="included-list-text" part="included-list-text">
        <span data-slot="included-list-label" part="included-list-label">
          {excluded ? <span className="cui-sr-only">{`${excludedLabel} `}</span> : null}
          {parts.filter((part) => !isPlaced(part))}
        </span>
        {parts.filter(isPlaced)}
      </span>
    </li>
  );
}

/** A marked lead word or phrase inside the item's words: “**Free** shipping”. Its colour is `--cui-included-list-highlight` (the brand ink). */
export function IncludedListHighlight({ className, ...props }: ComponentProps<"strong">) {
  return <strong data-slot="included-list-highlight" part="included-list-highlight" className={className} {...props} />;
}

/** A second, quieter line under the item's words: “Ships with every order”. */
export function IncludedListDescription({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="included-list-description" part="included-list-description" className={className} {...props} />;
}

/** What the thing is worth, at the row's end: “$24 value”, “Free”. Formatted by the host. */
export function IncludedListValue({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="included-list-value" part="included-list-value" className={className} {...props} />;
}
