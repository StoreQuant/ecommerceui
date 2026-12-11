import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { ArrowIcon, LockIcon } from "./_lib/icons";
import { money } from "./_lib/money";

export const previews = [
  { label: "Price at the end", props: { look: "split" } },
  { label: "Price beside the text", props: { look: "inline" } },
];

/** A call-to-action button showing a compare-at and current price in split or inline layout. */
export default function ButtonCtaPrice({ look = "split" }: { look?: "split" | "inline" }) {
  return (
    <ButtonFrame>
      {look === "split" ? (
        <Button size="xl" block layout="split">
          <ButtonIcon>
            <LockIcon />
          </ButtonIcon>
          <ButtonText>Checkout</ButtonText>
          <ButtonPrice compare={money(4990)}>{money(2495)}</ButtonPrice>
        </Button>
      ) : (
        <Button size="xl" block>
          <ButtonText>Add to cart</ButtonText>
          <ButtonPrice compare={money(4990)}>{money(2495)}</ButtonPrice>
          <ButtonIcon position="end">
            <ArrowIcon />
          </ButtonIcon>
        </Button>
      )}
    </ButtonFrame>
  );
}
