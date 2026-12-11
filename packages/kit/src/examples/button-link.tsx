import { Button, ButtonIcon, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { ArrowIcon } from "./_lib/icons";

/** A navigation anchor rendered with button styling via the render prop. */
export default function ButtonLink() {
  // A link that looks like a button: Base UI's render prop swaps the element.
  return (
    <ButtonFrame>
      <Button size="xl" block render={<a href="#checkout" />}>
        <ButtonText>Proceed to checkout</ButtonText>
        <ButtonIcon position="end">
          <ArrowIcon />
        </ButtonIcon>
      </Button>
    </ButtonFrame>
  );
}
