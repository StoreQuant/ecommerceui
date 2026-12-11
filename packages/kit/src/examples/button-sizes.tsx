import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

export const previews = [
  { label: "Extra large", props: { size: "xl" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Small", props: { size: "sm" } },
];

/** Button heights from extra large down to small on the control scale. */
export default function ButtonSizes({ size = "xl" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  return (
    <ButtonFrame>
      <Button size={size} block>
        Add to cart
      </Button>
    </ButtonFrame>
  );
}
