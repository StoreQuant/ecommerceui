import { ArrowUp, Sparkles } from "lucide-react";
import { type CommerceStyle } from "../primitives/tokens";
import { TextField, TextFieldAction, TextFieldControl, TextFieldDescription, TextFieldIcon, TextFieldInput, TextFieldLabel } from "../primitives/text-field";

/**
 * A question box with a gradient ring: --cui-text-field-edge-image draws a gradient over the edge, in the edge's width
 * (--cui-text-field-edge-width). A pill box, a leading icon and a round ghost send.
 */
const PROMPT = {
  "--cui-text-field-height": "56px",
  "--cui-text-field-padding": "var(--cui-space-1-5)",
  "--cui-text-field-radius": "9999px",
  "--cui-text-field-inset": "var(--cui-space-5)",
  "--cui-text-field-edge-width": "2px",
  "--cui-text-field-edge-image": "linear-gradient(100deg, var(--ec-accent), var(--ec-brand))",
} as CommerceStyle;

export default function TextFieldPrompt() {
  return (
    <form onSubmit={(event) => event.preventDefault()} style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <TextField name="question" style={PROMPT}>
        <TextFieldLabel hidden>Ask about our products</TextFieldLabel>
        <TextFieldControl>
          <TextFieldIcon>
            <Sparkles />
          </TextFieldIcon>
          <TextFieldInput placeholder="Which plan suits a 30-minute run?" />
          <TextFieldAction variant="ghost" aria-label="Ask" style={{ boxShadow: "inset 0 0 0 var(--ec-border-width) var(--ec-border-strong)" }}>
            <ArrowUp />
          </TextFieldAction>
        </TextFieldControl>
        <TextFieldDescription>Answers come from our product guides.</TextFieldDescription>
      </TextField>
    </form>
  );
}
