"use client";

import { Button } from "../primitives/button";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarMedia,
  StickyBuyBarNote,
  StickyBuyBarTitle,
} from "../widgets/sticky-buy-bar";
import { useRef, type CSSProperties } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const page: CSSProperties = {
  width: "100%",
  height: 440,
  overflowY: "auto",
  border: "calc(var(--cui-border-width) / 2) solid var(--cui-border)",
  borderRadius: "var(--cui-radius-card)",
  background: "var(--cui-background)",
};
const section: CSSProperties = { display: "grid", gap: "var(--cui-space-3)", padding: "var(--cui-space-6) var(--cui-space-4)" };
const heading: CSSProperties = { font: "var(--cui-weight-bold) var(--cui-text-xl) / var(--cui-leading-tight) var(--cui-font-display)" };
const copy: CSSProperties = { color: "var(--cui-muted-foreground)" };

/**
 * A page in a frame: scroll it. The bar appears after 120px and stands down while the offer at the end is in view.
 * The offer's button is the last thing in its section, so the bar waits for 90% of the section (`standDownThreshold`):
 * it leaves when that button has arrived, and the page is never without a buy button. Its own button takes the
 * shopper to that offer. On a real page, leave `position` and `scrollContainer` out (the bar
 * pins to the viewport and watches the window) and make the button a link to the offer: `render={<a href="#offer" />}`.
 */
export default function StickyBuyBarPage() {
  const scroller = useRef<HTMLDivElement>(null);
  const offer = useRef<HTMLDivElement>(null);
  return (
    <div ref={scroller} style={page} tabIndex={0} role="region" aria-label="Mushroom Coffee product page">
      <div style={section}>
        <div style={heading}>Coffee that is kinder to your afternoon</div>
        <div style={copy}>Lion's mane, chaga and half the caffeine of a cup of coffee, in a bag that lasts a month.</div>
        <div style={{ aspectRatio: "4 / 3", borderRadius: "var(--cui-radius-image)", overflow: "hidden", display: "grid" }}>
          <Placeholder ratio="landscape-4x3" />
        </div>
      </div>
      <div style={section}>
        <div style={heading}>Half the caffeine, none of the crash</div>
        <div style={copy}>Each serving has 48 mg of caffeine, about half a cup of coffee, with lion's mane and chaga in place of the rest.</div>
        <div style={copy}>It mixes in hot water or milk in ten seconds and tastes like a dark roast with a little cocoa.</div>
      </div>
      <div style={section}>
        <div style={heading}>Made to be a habit</div>
        <div style={copy}>A bag is thirty servings. Most people drink one in the morning and stop reaching for a second coffee by the end of the first week.</div>
      </div>
      <div ref={offer} style={{ ...section, background: "var(--cui-muted)" }}>
        <div style={heading}>{`Try your first bag for ${money(1800)}`}</div>
        <div style={copy}>Thirty servings, free shipping and 30 days to change your mind.</div>
        <Button size="xl" block>
          Claim 50% off
        </Button>
      </div>
      <StickyBuyBar position="sticky" scrollContainer={scroller} standDownFor={offer} standDownThreshold={0.9} after={120} aria-label="Buy Mushroom Coffee">
        <StickyBuyBarMedia>
          <Placeholder ratio="square-1x1" />
        </StickyBuyBarMedia>
        <StickyBuyBarContent>
          <StickyBuyBarTitle>Mushroom Coffee</StickyBuyBarTitle>
          <StickyBuyBarDescription>{`30 servings, ${money(1800)} today`}</StickyBuyBarDescription>
        </StickyBuyBarContent>
        <StickyBuyBarActions>
          <Button onClick={() => offer.current?.scrollIntoView({ block: "nearest" })}>Claim 50% off</Button>
          <StickyBuyBarNote>30-day money-back guarantee</StickyBuyBarNote>
        </StickyBuyBarActions>
      </StickyBuyBar>
    </div>
  );
}
