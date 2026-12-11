import { TextField, TextFieldControl, TextFieldError, TextFieldInput, TextFieldLabel } from "../primitives/text-field";

/** A value your own check refused: `invalid` on the field draws the error edge and shows the error line. */
export default function TextFieldErrorExample() {
  return (
    <TextField invalid style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <TextFieldLabel>Discount code</TextFieldLabel>
      <TextFieldControl>
        <TextFieldInput defaultValue="SPRING10" autoComplete="off" />
      </TextFieldControl>
      <TextFieldError match>That code ended on March 31. Try WELCOME15.</TextFieldError>
    </TextField>
  );
}
