import {
  FreeShippingProgress,
  FreeShippingProgressIcon,
  FreeShippingProgressMessage,
} from "../primitives/free-shipping-progress";
import { money } from "./_lib/money";

export const previews = [
  { label: "Not yet", props: { unlocked: false } },
  { label: "Unlocked", props: { unlocked: true } },
];

/** A dashed status line showing how much more to spend for free shipping or that it is unlocked. */
export default function FreeShippingStatus({ unlocked = false }: { unlocked?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <FreeShippingProgress variant="status" unlocked={unlocked}>
        <FreeShippingProgressIcon />
        <FreeShippingProgressMessage>
          {unlocked ? "Free shipping unlocked" : `You're ${money(2700, 2)} away from free shipping`}
        </FreeShippingProgressMessage>
      </FreeShippingProgress>
    </div>
  );
}
