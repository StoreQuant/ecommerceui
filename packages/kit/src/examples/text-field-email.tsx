import { ArrowRight, Mail } from "lucide-react";
import {
  TextField,
  TextFieldAction,
  TextFieldControl,
  TextFieldDescription,
  TextFieldIcon,
  TextFieldInput,
  TextFieldLabel,
} from "../primitives/text-field";

export const previews = [
  { label: "Words on the action", props: { action: "words" } },
  { label: "An arrow on the action", props: { action: "icon" } },
];

/** An email for a first-order discount: a leading envelope, the input, and a submit inside the box. */
export default function TextFieldEmail({ action = "words" }: { action?: "words" | "icon" }) {
  return (
    <form onSubmit={(event) => event.preventDefault()} style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <TextField name="email">
        <TextFieldLabel>Get 15% off your first order</TextFieldLabel>
        <TextFieldControl>
          <TextFieldIcon>
            <Mail size={18} />
          </TextFieldIcon>
          <TextFieldInput type="email" placeholder="you@example.com" autoComplete="email" required />
          {action === "words" ? (
            <TextFieldAction>Get my code</TextFieldAction>
          ) : (
            <TextFieldAction aria-label="Get my code">
              <ArrowRight size={18} />
            </TextFieldAction>
          )}
        </TextFieldControl>
        <TextFieldDescription>One email a week. Unsubscribe anytime.</TextFieldDescription>
      </TextField>
    </form>
  );
}
