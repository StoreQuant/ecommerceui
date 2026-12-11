import type { ComponentTokens } from "./tokens";

/** Checkbox box sizes. A checkbox card's `controlSize` uses the same boxes, so both checkboxes match. */
export const tokens = {
  "checkbox-size-xs": { value: "16px", group: "Space", description: "Checkbox box at `size=\"xs\"`." },
  "checkbox-size-sm": { value: "20px", group: "Space", description: "Checkbox box at `size=\"sm\"`, the default, and a checkbox card's `sm` control." },
  "checkbox-size-md": { value: "24px", group: "Space", description: "Checkbox box at `size=\"md\"`, and a checkbox card's `md` control." },
  "checkbox-size-lg": { value: "28px", group: "Space", description: "Checkbox box at `size=\"lg\"`, and a checkbox card's `lg` control." },
} satisfies ComponentTokens;
