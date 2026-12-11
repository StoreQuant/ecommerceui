"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Rating } from "../primitives/rating";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";
import { type CommerceStyle } from "../primitives/tokens";
import { money } from "./_lib/money";

/**
 * A dark band whose components follow it: the ground, the inks and the edges are re-pointed at the brand's dark
 * roles on the band's wrapper, and each role derived from them is written again, because a derived role keeps the
 * value it had at the root. The chosen fill moves, so the brand's chosen text is cleared with it (`initial`). Kit parts
 * take the same scope with `tone="inverse"` (see on-dark-scope).
 */
const ON_DARK = {
  "--ec-bg": "var(--ec-dark-surface)",
  "--ec-surface": "color-mix(in oklab, var(--ec-on-dark) 7%, var(--ec-dark-surface))",
  "--ec-surface-raised": "color-mix(in oklab, var(--ec-on-dark) 11%, var(--ec-dark-surface))",
  "--ec-ink": "var(--ec-on-dark)",
  "--ec-ink-muted": "var(--ec-dark-muted)",
  "--ec-ink-subtle": "color-mix(in oklab, var(--ec-on-dark) 62%, var(--ec-dark-surface))",
  "--ec-border": "color-mix(in oklab, var(--ec-on-dark) 20%, var(--ec-dark-surface))",
  "--ec-border-strong": "color-mix(in oklab, var(--ec-on-dark) 46%, var(--ec-dark-surface))",
  "--ec-star-empty": "color-mix(in oklab, var(--ec-on-dark) 46%, var(--ec-dark-surface))",
  "--ec-price": "var(--ec-on-dark)",
  "--ec-compare-at": "var(--ec-dark-muted)",
  "--ec-selected-bg": "color-mix(in oklab, var(--ec-on-dark) 9%, var(--ec-dark-surface))",
  "--ec-selected-fg": "initial",
  "--ec-selected-border": "var(--ec-on-dark)",
  "--ec-selected-border-fg": "initial",
  "--ec-ring": "var(--ec-on-dark)",
  "--ec-brand-ink": "var(--ec-brand-ink-on-dark, var(--ec-on-dark))",
  "--ec-brand-subtle": "color-mix(in oklab, var(--ec-brand) 18%, var(--ec-dark-surface))",
  "--ec-control-thumb": "color-mix(in oklab, var(--ec-on-dark) 18%, var(--ec-dark-surface))",
  "--ec-control-thumb-fg": "var(--ec-on-dark)",
} as CommerceStyle;

const FAQ = [
  { value: "ship", q: "How quickly does my order ship?", a: "Orders placed before 2pm ship the same business day." },
  { value: "cancel", q: "Can I pause or cancel?", a: "Yes. Skip, swap or cancel in one tap from your account." },
];

/** Rating, price, tabs, a stepper and a FAQ on a dark band, restyled by scoping roles on the band and nothing else. */
export default function BandDarkRoles() {
  return (
    <div
      className="ec-band-dark"
      style={{ ...ON_DARK, display: "grid", gap: "var(--cui-space-4)", width: "100%", padding: "var(--cui-space-6) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)" }}
    >
      <Rating count="(8,242)" label="Rated 4.8 out of 5 from 8,242 reviews">
        4.8
      </Rating>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "var(--cui-space-3)" }}>
        <Price>
          <PriceAmount>{money(2995)}</PriceAmount>
          <PriceCompare>{money(4990)}</PriceCompare>
        </Price>
        <QuantityStepper label="Daily Formula" name="formula" defaultValue={1} min={1} max={6} />
      </div>
      <Tabs variant="pills" defaultValue="monthly">
        <TabsList layout="fill" aria-label="Purchase options">
          <TabsTrigger value="once">One-time</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>
        <TabsContent value="once">One pouch, 30 servings. Pay once.</TabsContent>
        <TabsContent value="monthly">A pouch every 30 days at 20% off. Cancel anytime.</TabsContent>
      </Tabs>
      <Accordion defaultValue={["ship"]}>
        {FAQ.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
