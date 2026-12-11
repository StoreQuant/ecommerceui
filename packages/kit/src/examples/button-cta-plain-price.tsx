import { Button, ButtonPrice, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { money } from "./_lib/money";

/** An outline upgrade button with a plain compare-at and current price inline with the label. */
export default function ButtonCtaPlainPrice() {
  return (
    <ButtonFrame>
      <Button variant="outline" size="xl" block>
        <ButtonText>Upgrade to 3 bags for</ButtonText>
        <ButtonPrice variant="plain" compare={money(9000, 2)}>
          {money(4950)}
        </ButtonPrice>
      </Button>
    </ButtonFrame>
  );
}
