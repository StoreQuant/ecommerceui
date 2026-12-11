"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { ComponentProps, ReactNode } from "react";
import { CommerceScope } from "./_lib/scope";
import { onDarkRoles } from "./tokens";
import "./accordion.css";

/* ---------------------------------------------------------------------------------------------
 * Accordion: accessible disclosure group built on @base-ui/react/accordion for FAQs,
 * ingredients, clinical studies, and shipping details.
 * ------------------------------------------------------------------------------------------- */

export type AccordionProps = ComponentProps<typeof BaseAccordion.Root> & {
  variant?: "divided" | "cards" | "minimal";
  /** Divided: `all` (default) rules above the first item and under every item; `below` rules under each item only, so the list starts with no rule. */
  rules?: "all" | "below" | undefined;
  /** `inverse` sits the accordion on a dark band: its inks, edges and cards take the kit's on-dark scope (`onDarkRoles`). */
  tone?: "default" | "inverse" | undefined;
};

export function Accordion({ variant = "divided", rules = "all", tone = "default", className, style, ...props }: AccordionProps) {
  return (
    <CommerceScope>
      <BaseAccordion.Root
        data-slot="accordion"
        part="accordion"
        data-variant={variant}
        data-rules={variant === "divided" && rules === "below" ? rules : undefined}
        data-tone={tone === "inverse" ? tone : undefined}
        className={className}
        style={tone === "inverse" ? (state) => ({ ...onDarkRoles, ...(typeof style === "function" ? style(state) : style) }) : style}
        {...props}
      />
    </CommerceScope>
  );
}

export type AccordionItemProps = ComponentProps<typeof BaseAccordion.Item>;

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return <BaseAccordion.Item data-slot="accordion-item" part="accordion-item" className={className} {...props} />;
}

export type AccordionTriggerProps = ComponentProps<typeof BaseAccordion.Trigger> & {
  /**
   * The mark at the end: a chevron that turns over, a plus that turns into a cross, a plus whose upright turns down into
   * a minus (`plus-minus`), or your own icon (decorative; still unless `iconTurn` is set).
   */
  icon?: "chevron" | "plus" | "plus-minus" | ReactNode;
  /** The mark's size: `--cui-accordion-icon-size` (16px) at `md`, three quarters of it at `sm` and one and a half at `lg`. */
  iconSize?: "sm" | "md" | "lg" | undefined;
  /** Degrees your own icon turns when its panel opens: 45 makes a plus a cross, 180 turns an arrow over. */
  iconTurn?: 45 | 90 | 180 | undefined;
};

const ICON_PATHS = { chevron: "M4 6l4 4 4-4", plus: "M8 3.5v9M3.5 8h9", "plus-minus": "M3.5 8h9" };

export function AccordionTrigger({ icon = "chevron", iconSize = "md", iconTurn, className, children, ...props }: AccordionTriggerProps) {
  const drawn = icon === "chevron" || icon === "plus" || icon === "plus-minus" ? (icon as keyof typeof ICON_PATHS) : null;
  return (
    <BaseAccordion.Header data-slot="accordion-header" part="accordion-header">
      <BaseAccordion.Trigger data-slot="accordion-trigger" part="accordion-trigger" className={className} {...props}>
        <span data-slot="accordion-title" part="accordion-title">{children}</span>
        <span
          data-slot="accordion-icon"
          part="accordion-icon"
          data-icon={drawn === "chevron" ? undefined : (drawn ?? "custom")}
          data-size={iconSize === "md" ? undefined : iconSize}
          data-turn={drawn ? undefined : iconTurn}
          aria-hidden="true"
        >
          {drawn ? (
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={ICON_PATHS[drawn]} />
              {drawn === "plus-minus" ? <path data-slot="accordion-icon-upright" d="M8 3.5v9" /> : null}
            </svg>
          ) : (
            icon
          )}
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export type AccordionContentProps = ComponentProps<typeof BaseAccordion.Panel>;

export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <BaseAccordion.Panel data-slot="accordion-panel" part="accordion-panel" className={className} {...props}>
      <div data-slot="accordion-content" part="accordion-content">
        {children}
      </div>
    </BaseAccordion.Panel>
  );
}
