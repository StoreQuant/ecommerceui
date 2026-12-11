"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { CommerceScope } from "./_lib/scope";
import "./badge.css";

export type BadgeProps = useRender.ComponentProps<"span"> & {
  /**
   * `sale` is for discounts only, `savings` the soft saving tint beside a price ("Save 20%"), `urgency` for deadlines and
   * scarcity, `positive` for reassurance, `info` for informational status labels (the brand tint, or brand.json
   * `roles.info`). `popular` is the "Most popular" marker in the brand's own popular colour. `accent` paints the selected
   * colour, or its own pair when brand.json sets `roles.accentBadge`. `brand` is the brand fill with its text.
   */
  variant?: "neutral" | "accent" | "brand" | "popular" | "solid" | "outline" | "sale" | "savings" | "urgency" | "positive" | "info" | undefined;
  shape?: "pill" | "rounded" | undefined;
  /** `sm` is the badge inside a title or on a card's edge; `md` stands on its own line. */
  size?: "sm" | "md" | undefined;
};

export function Badge({ variant = "neutral", shape = "pill", size = "md", className, render, ...props }: BadgeProps) {
  const element = useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(
      { className, "data-slot": "badge", part: "badge", "data-variant": variant, "data-shape": shape, "data-size": size } as object,
      props,
    ),
  });
  return <CommerceScope as="span">{element}</CommerceScope>;
}
