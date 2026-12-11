"use client";

import { useState } from "react";
import { Badge } from "../primitives/badge";
import { type CommerceStyle } from "../primitives/tokens";
import { VariantSelect, VariantSelectContent, VariantSelectField, VariantSelectFieldLabel, VariantSelectIcon, VariantSelectItem, VariantSelectTrigger, VariantSelectValue } from "../primitives/variant-select";
import {
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardExtra,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

export const previews = [
  { label: "Framed", props: {} },
  { label: "Featured card filled", props: { look: "filled" } },
];

const EVERY = [
  { value: "2w", label: "2 weeks" },
  { value: "4w", label: "4 weeks" },
  { value: "6w", label: "6 weeks" },
];

/**
 * The pair's own chosen look, set on the group with roles: a thin ring, the page ground under it and a larger dot.
 * `filled` fills the chosen card with the brand color instead; the text on it follows --ec-selected-fg.
 */
const LOOKS = {
  framed: { "--ec-selected-width": "1px", "--ec-selected-bg": "var(--ec-bg)", "--ec-selected-fg": "initial", "--cui-selector-indicator-dot": "10px" },
  filled: {
    "--ec-selected-bg": "var(--ec-brand)",
    "--ec-selected-fg": "var(--ec-brand-fg)",
    "--ec-selected-mark": "var(--ec-brand-fg)",
    "--ec-banner-selected-bg": "var(--ec-brand-fg)",
    "--ec-banner-selected-fg": "var(--ec-brand)",
  },
} satisfies Record<string, CommerceStyle>;

/** The quiet lines and the checks of the filled card, written for the card that is chosen: a role set on the group would reach both. */
const ON_FILL = { "--ec-ink-muted": "color-mix(in oklab, var(--ec-brand-fg) 80%, var(--ec-brand))", "--ec-positive-fg": "var(--ec-brand-fg)" } as CommerceStyle;

/**
 * Subscribe and buy once as two complete cards, built from SelectorCard slots: a banner, a 24px radio, the price as
 * a pill, the perks, and on the subscription a delivery select. The look is scoped on the group, so other selectors
 * on the page keep the brand's.
 */
export default function SelectorPlanPair({ look = "framed" }: { look?: keyof typeof LOOKS }) {
  const [plan, setPlan] = useState<string | null>("subscribe");
  const [every, setEvery] = useState("4w");
  const onFill = (value: string) => (look === "filled" && plan === value ? ON_FILL : undefined);
  return (
    <SelectorGroup aria-label="Purchase plan" name="plan" value={plan} onValueChange={setPlan} layout="grid" columns={2} style={{ width: "100%", maxWidth: 640, margin: "0 auto", ...LOOKS[look] } as CommerceStyle}>
      <SelectorCard value="subscribe" align="start" style={onFill("subscribe")}>
        <SelectorCardHeader variant="solid" justify="center">
          Most popular
        </SelectorCardHeader>
        <SelectorCardIndicator size="xl" variant={look === "framed" ? "outline" : undefined} />
        <SelectorCardContent>
          <SelectorCardTitle>
            Subscribe
            <Badge variant="savings" shape="pill">
              {money(4250, 2)}
            </Badge>
          </SelectorCardTitle>
          <SelectorCardDescription>Save 15% on every order</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardFeatures>
          <SelectorCardFeature>Free shipping</SelectorCardFeature>
          <SelectorCardFeature>Cancel anytime</SelectorCardFeature>
        </SelectorCardFeatures>
        <SelectorCardExtra>
          <VariantSelectField>
            <VariantSelectFieldLabel>Deliver every</VariantSelectFieldLabel>
            <VariantSelect
              name="every"
              value={every}
              onValueChange={(next) => {
                if (next) setEvery(next);
              }}
              items={EVERY}
            >
              <VariantSelectTrigger>
                <VariantSelectValue />
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {EVERY.map((item) => (
                  <VariantSelectItem key={item.value} value={item.value} label={item.label}>
                    {item.label}
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
        </SelectorCardExtra>
      </SelectorCard>
      <SelectorCard value="once" align="start" style={onFill("once")}>
        <SelectorCardIndicator size="xl" variant={look === "framed" ? "outline" : undefined} />
        <SelectorCardContent>
          <SelectorCardTitle>
            One-time
            <Badge variant="neutral" shape="pill">
              {money(5000, 2)}
            </Badge>
          </SelectorCardTitle>
          <SelectorCardDescription>A single delivery</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardFeatures>
          <SelectorCardFeature>Free over {money(7500)}</SelectorCardFeature>
          <SelectorCardFeature state="crossed">15% savings</SelectorCardFeature>
        </SelectorCardFeatures>
      </SelectorCard>
    </SelectorGroup>
  );
}
