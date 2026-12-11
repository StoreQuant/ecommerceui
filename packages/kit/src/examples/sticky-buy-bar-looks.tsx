import type { CSSProperties } from "react";
import { Button } from "../primitives/button";
import { type CommerceStyle } from "../primitives/tokens";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarTitle,
} from "../widgets/sticky-buy-bar";
import { money } from "./_lib/money";

const page: CSSProperties = {
  width: "100%",
  overflow: "hidden",
  border: "calc(var(--cui-border-width) / 2) solid var(--cui-border)",
  borderRadius: "var(--cui-radius-card)",
  background: "var(--cui-background)",
};
const section: CSSProperties = { display: "grid", gap: "var(--cui-space-2)", padding: "var(--cui-space-6) var(--cui-space-4)" };
const heading: CSSProperties = { font: "var(--cui-weight-bold) var(--cui-text-xl) / var(--cui-leading-tight) var(--cui-font-display)" };

/** The bar's own fill, ink and edge: the dark band pair, with no edge. */
const DARK_BAR = {
  "--cui-sticky-buy-bar-bg": "var(--ec-dark-surface)",
  "--cui-sticky-buy-bar-fg": "var(--ec-on-dark)",
  "--cui-sticky-buy-bar-border": "transparent",
} as CommerceStyle;

/** A strip in the buy colour holding one link. */
const CTA_STRIP = {
  "--cui-sticky-buy-bar-bg": "var(--ec-cta-bg)",
  "--cui-sticky-buy-bar-fg": "var(--ec-cta-fg)",
  "--cui-sticky-buy-bar-border": "transparent",
} as CommerceStyle;

export const previews = [
  { label: "Filled bar, product line kept", props: { look: "filled" } },
  { label: "Corner pill", props: { look: "corner" } },
  { label: "Link strip", props: { look: "link" } },
];

/**
 * Three bar looks on the bar's own tokens: a dark bar (`--cui-sticky-buy-bar-bg`, `-fg`, `-border`) that keeps its
 * product line beside the button on a phone (`content="always"`), a pill in the bottom-start corner
 * (`placement="corner-start"`), and a strip in the buy colour with one centred link.
 */
export default function StickyBuyBarLooks({ look = "filled" }: { look?: "filled" | "corner" | "link" }) {
  return (
    <div style={page}>
      <div style={section}>
        <div style={heading}>Half the caffeine, none of the crash</div>
      </div>
      {look === "filled" ? (
        <StickyBuyBar open position="sticky" content="always" aria-label="Buy Mushroom Coffee" style={DARK_BAR}>
          <StickyBuyBarContent>
            <StickyBuyBarTitle>Mushroom Coffee</StickyBuyBarTitle>
            <StickyBuyBarDescription>{`${money(7200)} every 90 days`}</StickyBuyBarDescription>
          </StickyBuyBarContent>
          <StickyBuyBarActions>
            <Button tone="inverse">Add to cart</Button>
          </StickyBuyBarActions>
        </StickyBuyBar>
      ) : look === "corner" ? (
        <StickyBuyBar open position="sticky" placement="corner-start" aria-label="Claim the offer">
          <StickyBuyBarContent>
            <StickyBuyBarTitle>Your 40% off is waiting</StickyBuyBarTitle>
          </StickyBuyBarContent>
          <StickyBuyBarActions>
            <Button size="sm">Claim</Button>
          </StickyBuyBarActions>
        </StickyBuyBar>
      ) : (
        <StickyBuyBar open position="sticky" aria-label="Buy" style={CTA_STRIP}>
          <StickyBuyBarActions>
            <Button variant="link" render={<a href="#offer" />}>
              Get 3 bottles and save 40%
            </Button>
          </StickyBuyBarActions>
        </StickyBuyBar>
      )}
    </div>
  );
}
