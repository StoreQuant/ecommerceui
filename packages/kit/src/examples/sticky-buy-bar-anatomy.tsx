import { Button, ButtonPrice, ButtonText } from "../primitives/button";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarMedia,
  StickyBuyBarNote,
  StickyBuyBarTitle,
} from "../widgets/sticky-buy-bar";
import type { CSSProperties } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const page: CSSProperties = {
  width: "100%",
  overflow: "hidden",
  border: "calc(var(--cui-border-width) / 2) solid var(--cui-border)",
  borderRadius: "var(--cui-radius-card)",
  background: "var(--cui-background)",
};
const section: CSSProperties = { display: "grid", gap: "var(--cui-space-2)", padding: "var(--cui-space-6) var(--cui-space-4)" };
const heading: CSSProperties = { font: "var(--cui-weight-bold) var(--cui-text-xl) / var(--cui-leading-tight) var(--cui-font-display)" };
const copy: CSSProperties = { color: "var(--cui-muted-foreground)" };

export const previews = [
  { label: "Product and button", props: { look: "product" } },
  { label: "Button and note", props: { look: "button" } },
];

/**
 * The bar at rest, at the end of a page. Controlled `open` shows it without a scroll, and `position="sticky"` keeps
 * it in the frame instead of on the viewport. Under 556px of bar the product line leaves and the button takes the row.
 */
export default function StickyBuyBarAnatomy({ look = "product" }: { look?: "product" | "button" }) {
  return (
    <div style={page}>
      <div style={section}>
        <div style={heading}>Half the caffeine, none of the crash</div>
        <div style={copy}>Each serving has 48 mg of caffeine, about half a cup of coffee, with lion's mane and chaga in place of the rest.</div>
      </div>
      <StickyBuyBar open position="sticky" aria-label="Buy Mushroom Coffee">
        {look === "product" ? (
          <>
            <StickyBuyBarMedia>
              <Placeholder ratio="square-1x1" />
            </StickyBuyBarMedia>
            <StickyBuyBarContent>
              <StickyBuyBarTitle>Mushroom Coffee</StickyBuyBarTitle>
              <StickyBuyBarDescription>Three bags, ships every 90 days</StickyBuyBarDescription>
            </StickyBuyBarContent>
          </>
        ) : null}
        <StickyBuyBarActions>
          <Button layout="split">
            <ButtonText>Add to cart</ButtonText>
            <ButtonPrice compare={money(10800)}>{money(7200)}</ButtonPrice>
          </Button>
          {look === "button" ? <StickyBuyBarNote>Free shipping and 30-day returns</StickyBuyBarNote> : null}
        </StickyBuyBarActions>
      </StickyBuyBar>
    </div>
  );
}
