import type { ComponentTokens } from "./tokens";

/** Accordion's own measurement. The mark's color is --cui-accordion-icon-color, set per accordion; unset, it is --ec-ink-muted. */
export const tokens = {
  "accordion-icon-size": { value: "16px", group: "Space", description: "The trigger's mark at `iconSize=\"md\"`; `sm` is three quarters of it and `lg` one and a half. Its box is 4px larger." },
} satisfies ComponentTokens;
