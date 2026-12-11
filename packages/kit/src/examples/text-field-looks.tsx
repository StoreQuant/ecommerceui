import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { Button } from "../primitives/button";
import { type CommerceStyle } from "../primitives/tokens";
import { TextField, TextFieldAction, TextFieldControl, TextFieldIcon, TextFieldInput, TextFieldLabel } from "../primitives/text-field";

/**
 * Three looks from tokens set on one field: a slim header search in caps with an ink edge and a trailing icon, a review
 * search on the card corner with a hairline edge, and a footer email on a dark band with a soft edge and a small arrow.
 */
const HEADER_SEARCH = {
  "--cui-text-field-height": "36px",
  "--cui-text-field-inset": "var(--cui-space-3)",
  "--cui-text-field-border": "var(--ec-ink)",
  "--cui-text-field-font-family": "var(--ec-font-mono)",
  "--cui-text-field-font-size": "13px",
  "--cui-text-field-text-transform": "uppercase",
  "--cui-text-field-letter-spacing": "0.04em",
  "--cui-text-field-placeholder": "var(--ec-ink)",
  "--cui-text-field-icon-color": "var(--ec-ink)",
  "--cui-text-field-icon-size": "16px",
} as CommerceStyle;

const REVIEW_SEARCH = {
  "--cui-text-field-height": "44px",
  "--cui-text-field-radius": "var(--ec-radius-card)",
  "--cui-text-field-border": "var(--ec-border)",
  "--cui-text-field-font-size": "14px",
  "--cui-text-field-icon-size": "18px",
} as CommerceStyle;

const FOOTER_EMAIL = {
  "--cui-text-field-border": "color-mix(in oklab, var(--ec-ink) 70%, transparent)",
  "--cui-text-field-placeholder": "color-mix(in oklab, var(--ec-ink) 70%, transparent)",
  "--cui-text-field-bg": "transparent",
  "--cui-text-field-font-size": "15px",
  "--cui-text-field-icon-size": "16px",
} as CommerceStyle;

export default function TextFieldLooks() {
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-5)", width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <TextField style={HEADER_SEARCH}>
        <TextFieldLabel hidden>Search the shop</TextFieldLabel>
        <TextFieldControl>
          <TextFieldInput type="search" placeholder="Search" />
          <TextFieldIcon>
            <Search />
          </TextFieldIcon>
        </TextFieldControl>
      </TextField>
      <TextField style={REVIEW_SEARCH}>
        <TextFieldLabel hidden>Search 1,284 reviews</TextFieldLabel>
        <TextFieldControl>
          <TextFieldIcon>
            <Search />
          </TextFieldIcon>
          <TextFieldInput type="search" placeholder="Search 1,284 reviews" />
        </TextFieldControl>
      </TextField>
      <div style={{ padding: "var(--cui-space-6) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)", background: "var(--ec-dark-surface)" }}>
        <form onSubmit={(event) => event.preventDefault()}>
          <TextField tone="inverse" name="email" style={FOOTER_EMAIL}>
            <TextFieldLabel>Join the list</TextFieldLabel>
            <TextFieldControl>
              <TextFieldInput type="email" placeholder="Email address" autoComplete="email" required />
              <TextFieldAction variant="ghost" aria-label="Join">
                <ChevronRight />
              </TextFieldAction>
            </TextFieldControl>
          </TextField>
        </form>
      </div>
      <form onSubmit={(event) => event.preventDefault()}>
        <TextField name="email-wide" style={{ "--cui-text-field-inset": "var(--cui-space-3)" } as CommerceStyle}>
          <TextFieldLabel hidden>Your email</TextFieldLabel>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--cui-space-2)" }}>
            <TextFieldControl style={{ flex: "1 1 200px" }}>
              <TextFieldInput type="email" placeholder="Your email" autoComplete="email" />
            </TextFieldControl>
            <Button type="submit" style={{ flex: "1 1 120px" }}>
              Subscribe <ArrowRight />
            </Button>
          </div>
        </TextField>
      </form>
    </div>
  );
}
