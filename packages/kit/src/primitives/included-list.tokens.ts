import type { ComponentTokens } from "./tokens";

/**
 * IncludedList's own values. The check reads the positive role. Read with a fallback and unset by default:
 * --cui-included-list-chip and --cui-included-list-chip-foreground, a chip's fill and text (the surface and the ink where
 * the list sits, so they follow a scoped dark band; a brand's chip pair wins over both);
 * --cui-included-list-check-bg and --cui-included-list-check-fg, the check's disc and tick (the positive pair; a `plain`
 * mark reads the tick colour alone); --cui-included-list-highlight, an `IncludedListHighlight` word (the brand ink);
 * --cui-included-list-excluded-fg and --cui-included-list-excluded-mark, an excluded row's words and its cross (the
 * muted ink; the alert ink, else the muted ink); --cui-included-list-strike, the line through an excluded row (its text
 * colour). Inside a chosen card the card's text on its fill wins over each.
 */
export const tokens = {
  "included-list-column-min": {
    value: "176px",
    group: "Space",
    description: "Narrowest column of a two-column included list; narrower, the rows stack in one column. A centered list stacks at this default, whatever the token is set to.",
  },
} satisfies ComponentTokens;
