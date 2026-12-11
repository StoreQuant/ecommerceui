"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";
import { type CommerceStyle } from "../primitives/tokens";

export const previews = [
  { label: "Chips on a tint", props: { variant: "chips" } },
  { label: "Underline with a resting fill", props: { variant: "underline" } },
];

const GOALS = [
  { value: "focus", label: "Focus", body: "Lion's mane and L-theanine for calm, steady attention through the afternoon." },
  { value: "sleep", label: "Sleep", body: "Magnesium glycinate and tart cherry to wind down without next-day fog." },
  { value: "energy", label: "Energy", body: "B vitamins and green tea caffeine, released slowly over four hours." },
];

/**
 * The resting tabs in colours of their own, and taller triggers in the display type. Chips: `--cui-tabs-chip-bg` and
 * `--cui-tabs-chip-fg`. Underline: `--cui-tabs-underline-bg` fills the resting tabs and `--cui-tabs-underline-chosen-fg`
 * writes the chosen one. Both: `--cui-tabs-trigger-height` and `--cui-tabs-trigger-font-*`.
 */
const LOOKS = {
  chips: {
    "--cui-tabs-chip-bg": "var(--ec-surface)",
    "--cui-tabs-chip-fg": "var(--ec-ink)",
  },
  underline: {
    "--cui-tabs-underline-bg": "var(--ec-surface)",
    "--cui-tabs-underline-chosen-fg": "var(--ec-brand-ink)",
  },
} satisfies Record<string, CommerceStyle>;

const TYPE = {
  "--cui-tabs-trigger-height": "48px",
  "--cui-tabs-trigger-font-family": "var(--ec-font-display)",
  "--cui-tabs-trigger-font-weight": "var(--cui-weight-bold)",
} as CommerceStyle;

export default function TabsRestColors({ variant = "chips" }: { variant?: "chips" | "underline" }) {
  return (
    <Tabs variant={variant} defaultValue="focus" style={{ width: "100%", maxWidth: 480, margin: "0 auto", ...TYPE, ...LOOKS[variant] } as CommerceStyle}>
      <TabsList layout={variant === "underline" ? "fill" : undefined} aria-label="Shop by goal">
        {GOALS.map((goal) => (
          <TabsTrigger key={goal.value} value={goal.value}>
            {goal.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {GOALS.map((goal) => (
        <TabsContent key={goal.value} value={goal.value}>
          {goal.body}
        </TabsContent>
      ))}
    </Tabs>
  );
}
