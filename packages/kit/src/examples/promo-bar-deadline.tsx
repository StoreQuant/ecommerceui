import { PromoBar, PromoBarContent, PromoBarDeadline, PromoBarTitle } from "../widgets/promo-bar";

/** Tinted promo bar announcing a free gift with a written deadline instead of a clock. */
export default function PromoBarDeadlineExample() {
  return (
    <PromoBar variant="tint" aria-label="Free gift">
      <PromoBarContent>
        <PromoBarTitle>Free glass shaker with your first order</PromoBarTitle>
      </PromoBarContent>
      <PromoBarDeadline>Ends Sunday at midnight</PromoBarDeadline>
    </PromoBar>
  );
}
