"use client";

import { Button, ButtonIcon, ButtonPrice } from "../primitives/button";
import {
  AnimatedPrice,
  Price,
  PriceAmount,
  PriceCompare,
  PriceGroup,
  PriceSavings,
  PriceUnit,
} from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";
import { ArrowIcon } from "./_lib/icons";
import { money } from "./_lib/money";

export const ownsForm = true;

export const previews = [
  { label: "Default", props: {} },
  { label: "Sold out", props: { soldOut: "6" } },
  { label: "Adding", props: { adding: true } },
];

const tiers = [
  { value: "1", title: "1 bag", note: "30 servings", save: null, compare: null, price: 4500, unit: 150 },
  { value: "3", title: "3 bags", note: "90 servings", save: "Save 35%", compare: 13500, price: 8800, unit: 98, label: "Most popular" },
  { value: "6", title: "6 bags", note: "180 servings", save: "Save 45%", compare: 27000, price: 14900, unit: 83 },
];

const assurances = ["30-day money-back guarantee", "Free shipping"];

// The tiers stay one height when a narrow column gives a tier's saving a line of its own.
const tierList = { gridAutoRows: "1fr" } as const;
// A tier made taller that way keeps its row in the middle, and the price (`align="start"`) at the top of that row:
// on the title's line at every width, with the unit price on the servings' line.
const tierCard = { alignContent: "center" } as const;
// A saving follows its servings; in a narrow card it moves under them, whole. The room kept at the end makes it
// move before it comes close enough to the unit price to read as part of it.
const tierDescription = { paddingInlineEnd: "var(--cui-space-3)" } as const;

// The assurances under the button: one centered line while they fit, a line each in a narrower column.
const assuranceList = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--cui-space-1) var(--cui-space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
  color: "var(--cui-muted-foreground)",
  fontSize: "var(--cui-text-xs)",
  lineHeight: "var(--cui-space-4)",
} as const;
const assurance = { display: "flex", alignItems: "center", gap: "var(--cui-space-1)" } as const;
const check = { flex: "none", inlineSize: "var(--cui-space-3)", blockSize: "var(--cui-space-3)", color: "var(--cui-positive)" } as const;

/** The check before each assurance: a storefront brings its own icon set. */
function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={check}>
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

/**
 * `soldOut` is the value of a tier that is out of stock. `adding` holds the button's loading state so it can be
 * seen; without it, a submit shows that state for the 1.5s that stand in for the cart request.
 */
export default function SupplySelector({ soldOut, adding = false }: { soldOut?: string; adding?: boolean }) {
  // Starts on the most popular tier, or on the first one when that tier is the one sold out.
  const [bags, setBags] = useState(soldOut === "3" ? "1" : "3");
  const [pending, setPending] = useState(false);
  const tier = tiers.find((t) => t.value === bags)!;
  return (
    <form
      // The button keeps the distance the tiers keep from each other: a list with an edge label opens its rows to 20px.
      style={{ display: "grid", gap: "var(--cui-space-5)" }}
      onSubmit={(event) => {
        event.preventDefault();
        setPending(true);
        setTimeout(() => setPending(false), 1500);
      }}
    >
      <SelectorGroup aria-label="Supply" name="bags" value={bags} onValueChange={setBags} style={tierList}>
        {tiers.map((t) => {
          const unavailable = t.value === soldOut;
          return (
            <SelectorCard key={t.value} value={t.value} disabled={unavailable} style={tierCard}>
              <SelectorCardIndicator />
              <SelectorCardContent>
                <SelectorCardTitle>{t.title}</SelectorCardTitle>
                <SelectorCardDescription style={tierDescription}>
                  {t.note}
                  {t.save ? <PriceSavings>{t.save}</PriceSavings> : null}
                </SelectorCardDescription>
              </SelectorCardContent>
              <SelectorCardAside align="start">
                <Price layout="stacked" align="end">
                  <PriceGroup>
                    {t.compare ? <PriceCompare>{money(t.compare)}</PriceCompare> : null}
                    <PriceAmount>{money(t.price)}</PriceAmount>
                  </PriceGroup>
                  <PriceUnit>{`${money(t.unit, 2)}/serving`}</PriceUnit>
                </Price>
              </SelectorCardAside>
              {/* A sold-out tier stays in the list, disabled; the label on its edge says why, in place of any other. */}
              {unavailable ? (
                <SelectorCardLabel variant="neutral">Sold out</SelectorCardLabel>
              ) : t.label ? (
                <SelectorCardLabel>{t.label}</SelectorCardLabel>
              ) : null}
            </SelectorCard>
          );
        })}
      </SelectorGroup>
      <div style={{ display: "grid", gap: "var(--cui-space-2)" }}>
        <Button type="submit" block size="xl" loading={adding || pending}>
          Add to cart
          <ButtonPrice compare={tier.compare ? money(tier.compare) : undefined}>
            <AnimatedPrice value={money(tier.price)} />
          </ButtonPrice>
          <ButtonIcon position="end">
            <ArrowIcon />
          </ButtonIcon>
        </Button>
        <ul role="list" style={assuranceList}>
          {assurances.map((text) => (
            <li key={text} style={assurance}>
              <CheckIcon />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
