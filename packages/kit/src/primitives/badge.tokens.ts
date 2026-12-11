import type { ComponentTokens } from "./tokens";

/** Badge's own measurement. Its padding, radius, case and tracking are core tokens other badge-like parts share. */
export const tokens = {
  "badge-border-width": { value: "1px", group: "Shape", description: "The badge's edge, a hairline the `outline` variant draws. It sits inside the padding, so its width never changes the badge's height." },
} satisfies ComponentTokens;
