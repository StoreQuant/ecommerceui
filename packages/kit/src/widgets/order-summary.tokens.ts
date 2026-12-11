import type { ComponentTokens } from "../primitives/tokens";

/** OrderSummary's own measurements. */
export const tokens = {
  "order-summary-radius": { value: "var(--cui-radius-card)", group: "Shape", description: "Corner radius of an order summary drawn as a card." },
  "order-summary-padding": { value: "var(--cui-space-4)", group: "Space", description: "Inset of an order summary drawn as a card." },
  "order-summary-quantity-size": { value: "calc(var(--cui-spacing) * 5)", group: "Space", description: "The count on a line's thumbnail." },
} satisfies ComponentTokens;
