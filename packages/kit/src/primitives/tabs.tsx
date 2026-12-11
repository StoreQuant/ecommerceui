"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { CommerceScope } from "./_lib/scope";
import "./tabs.css";

/* ---------------------------------------------------------------------------------------------
 * Tabs: accessible tab panels built on @base-ui/react/tabs for product details, ingredients,
 * sizing guides, and review tabs.
 * ------------------------------------------------------------------------------------------- */

export type TabsProps = ComponentProps<typeof BaseTabs.Root> & {
  /**
   * `underline` marks the chosen tab with a line, `pills` slides a pill along a track, `chips` sets each tab apart and fills
   * the chosen one, `folder` gives the chosen tab the panel's fill and sets it flush on the panel.
   */
  variant?: "underline" | "pills" | "chips" | "folder";
  /** The triggers' type and padding. Every size keeps a 44px tap area. */
  size?: "sm" | "md" | "lg";
};

export function Tabs({ variant = "underline", size = "md", className, ...props }: TabsProps) {
  return (
    <CommerceScope>
      <BaseTabs.Root
        data-slot="tabs"
        part="tabs"
        data-variant={variant}
        data-size={size === "md" ? undefined : size}
        className={className}
        {...props}
      />
    </CommerceScope>
  );
}

export type TabsListProps = ComponentProps<typeof BaseTabs.List> & {
  /** `inline` sizes the triggers to their words; `fill` shares the list's width equally; `grid` wraps them into `--cui-tabs-columns` equal columns. */
  layout?: "inline" | "fill" | "grid";
};

export function TabsList({ layout = "inline", className, children, ...props }: TabsListProps) {
  return (
    <BaseTabs.List data-slot="tabs-list" part="tabs-list" data-layout={layout === "inline" ? undefined : layout} className={className} {...props}>
      {children}
      <BaseTabs.Indicator data-slot="tabs-indicator" part="tabs-indicator" />
    </BaseTabs.List>
  );
}

export type TabsTriggerProps = ComponentProps<typeof BaseTabs.Tab>;

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return <BaseTabs.Tab data-slot="tabs-trigger" part="tabs-trigger" className={className} {...props} />;
}

export type TabsContentProps = ComponentProps<typeof BaseTabs.Panel>;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return <BaseTabs.Panel data-slot="tabs-content" part="tabs-content" className={className} {...props} />;
}
