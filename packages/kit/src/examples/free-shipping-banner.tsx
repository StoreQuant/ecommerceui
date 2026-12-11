import {
  FreeShippingProgress,
  FreeShippingProgressIcon,
  FreeShippingProgressMessage,
} from "../primitives/free-shipping-progress";
import { money } from "./_lib/money";

export const previews = [
  { label: "Threshold", props: { unlocked: false } },
  { label: "Unlocked", props: { unlocked: true } },
];

/** A quiet banner showing the free-shipping threshold or unlocked state. */
export default function FreeShippingBanner({ unlocked = false }: { unlocked?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <FreeShippingProgress unlocked={unlocked}>
        <FreeShippingProgressIcon />
        <FreeShippingProgressMessage>
          {unlocked ? "Your order ships free" : `Free shipping on orders ${money(7500)}+`}
        </FreeShippingProgressMessage>
      </FreeShippingProgress>
    </div>
  );
}
