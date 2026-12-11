import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

export const previews = [
  { label: "Primary", props: { variant: "primary" } },
  { label: "Outline", props: { variant: "outline" } },
  { label: "Ghost", props: { variant: "ghost" } },
];

/** Disabled primary, outline and ghost buttons for an action that does not apply. */
export default function ButtonDisabled({ variant = "primary" }: { variant?: "primary" | "outline" | "ghost" }) {
  return (
    <ButtonFrame>
      <Button variant={variant} size="xl" block disabled>
        {variant === "ghost" ? "Remove" : "Sold out"}
      </Button>
    </ButtonFrame>
  );
}
