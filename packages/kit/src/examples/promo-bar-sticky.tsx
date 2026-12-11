import type { CSSProperties } from "react";
import { PromoBar, PromoBarContent, PromoBarDeadline, PromoBarTitle } from "../widgets/promo-bar";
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
 * A page in a frame: scroll it. The bar sticks inside its parent, so it is a child of the element that holds the
 * page's content, here the frame. On a real page that element is the body or the layout's wrapper.
 */
export default function PromoBarSticky() {
  return (
    <div style={page} tabIndex={0} role="region" aria-label="Mushroom Coffee product page">
      <PromoBar sticky aria-label="Fall sale">
        <PromoBarContent>
          <PromoBarTitle>Fall sale: 30% off everything</PromoBarTitle>
        </PromoBarContent>
        <PromoBarDeadline>Ends Sunday at midnight</PromoBarDeadline>
      </PromoBar>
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
    </div>
  );
}
