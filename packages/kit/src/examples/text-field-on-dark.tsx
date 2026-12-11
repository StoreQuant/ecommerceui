import { ArrowRight } from "lucide-react";
import {
  TextField,
  TextFieldAction,
  TextFieldControl,
  TextFieldDescription,
  TextFieldInput,
  TextFieldLabel,
} from "../primitives/text-field";

/** `tone="inverse"` on a dark footer band: the box, the words and the focus ring follow the band. */
export default function TextFieldOnDark() {
  return (
    <div style={{ width: "100%", padding: "var(--cui-space-6) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)", background: "var(--ec-dark-surface)" }}>
      <form onSubmit={(event) => event.preventDefault()} style={{ maxWidth: 420, margin: "0 auto" }}>
        <TextField tone="inverse" name="email">
          <TextFieldLabel>Join 120,000 readers</TextFieldLabel>
          <TextFieldControl>
            <TextFieldInput type="email" placeholder="Your email" autoComplete="email" required />
            <TextFieldAction aria-label="Join">
              <ArrowRight size={18} />
            </TextFieldAction>
          </TextFieldControl>
          <TextFieldDescription>Recipes and early access to new flavors. No spam.</TextFieldDescription>
        </TextField>
      </form>
    </div>
  );
}
