import { Price, PriceBadge, PriceLabel } from "../primitives/price";

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

/** Compact summary line pairing a savings percentage with a positive unlocked-perk badge. */
export default function PriceSavingsPerk() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" size="xs" align="between">
        <PriceLabel emphasis="strong">
          You’re saving <strong>59%</strong>
        </PriceLabel>
        <PriceBadge variant="positive" size="sm">
          <Check />
          Gifts unlocked: 4/4
        </PriceBadge>
      </Price>
    </div>
  );
}
