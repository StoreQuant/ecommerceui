import { Button, ButtonIcon, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { ArrowIcon, BagIcon } from "./_lib/icons";

export const previews = [
  { label: "Start", props: { position: "start" } },
  { label: "Inline", props: { position: "inline" } },
  { label: "End", props: { position: "end" } },
];

/** A button with an icon placed inline or pinned to the start or end edge. */
export default function ButtonCtaIcons({ position = "start" }: { position?: "inline" | "start" | "end" }) {
  return (
    <ButtonFrame>
      <Button size="xl" block>
        {position === "end" ? null : (
          <ButtonIcon position={position}>
            <BagIcon />
          </ButtonIcon>
        )}
        <ButtonText>{position === "end" ? "Proceed to checkout" : "Add to cart"}</ButtonText>
        {position === "end" ? (
          <ButtonIcon position="end">
            <ArrowIcon />
          </ButtonIcon>
        ) : null}
      </Button>
    </ButtonFrame>
  );
}
