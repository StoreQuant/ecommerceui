import { Button, ButtonDescription, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { LockIcon } from "./_lib/icons";
import { money } from "./_lib/money";

/** A split checkout button with a secondary description line stacked under the label. */
export default function ButtonCtaDescription() {
  return (
    <ButtonFrame>
      <Button size="xl" block layout="split">
        <ButtonIcon>
          <LockIcon />
        </ButtonIcon>
        <ButtonText>
          Complete order
          <ButtonDescription>Free shipping included</ButtonDescription>
        </ButtonText>
        <ButtonPrice>{money(8999)}</ButtonPrice>
      </Button>
    </ButtonFrame>
  );
}
