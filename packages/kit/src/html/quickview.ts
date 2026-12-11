import { CLOSE, el, esc, live, text } from "./internal";
import { priceParts, PRICE_COPY, PRICE_CRITICAL, type PriceHtml } from "./price";
import { volumePickerParts, VOLUME_PICKER_COPY, VOLUME_PICKER_CRITICAL, type VolumePickerOptionHtml } from "./volume-picker";

/** One product a shopper may pick units of, as the caller formatted it. */
export type QuickviewPickHtml = {
  /** What a step changes: the element's to read from `data-value`. */
  value: string;
  title: string;
  /** Decorative art beside the title; the title carries the name. */
  image?: { url: string } | null | undefined;
  count: number;
  /** The most units its stepper may set; + is off at it. */
  max: number;
  /** Why it cannot be added; it can still be removed. */
  unavailable?: string | null | undefined;
};

/** A group of picks: a pool's variants, or one group of a builder. */
export type QuickviewPickGroupHtml = {
  /** The group's own key: the element's to read from `data-group`. */
  key: string;
  /** Names the group: its internal heading, the steppers' group label. */
  legend: string;
  /** How many are chosen, shown under the legend. */
  status?: string | null | undefined;
  /** What the group charges, as the caller formatted it (a builder's group); none leaves it out. */
  price?: PriceHtml | null | undefined;
  items: readonly QuickviewPickHtml[];
};

export type QuickviewHtml = {
  /** The product's name; the dialog's title. */
  title: string;
  description?: string | null | undefined;
  /** Decorative artwork across the top; the title carries the name. */
  image?: { url: string } | null | undefined;
  /** The chosen option's price, or pending while it is being worked out. */
  price: PriceHtml | "pending";
  /** The options to choose among; none leaves the picker out. */
  options: readonly VolumePickerOptionHtml[] | { pending: number };
  /** Products to pick units of (a mix-and-match pool, a builder's groups); none leaves them out. */
  picks?: readonly QuickviewPickGroupHtml[] | undefined;
};

export type QuickviewHtmlOptions = {
  /** The radios' form name. */
  name?: string | undefined;
  copy?: Partial<QuickviewCopy> | undefined;
  /** The add button's state: its label while a click is answered, and held while the choice cannot be bought. */
  add?: { label?: string | undefined; busy?: boolean | undefined; disabled?: boolean | undefined } | undefined;
  /** Lines under the button: what became of the last add (`critical` is announced as an alert, `success` as a status). */
  messages?: ReadonlyArray<{ text: string; tone: "critical" | "success"; code?: string | undefined }> | undefined;
};

export type QuickviewCopy = {
  /** The corner button's accessible name. */
  close: string;
  /** The add button's label. */
  add: string;
  /** A kicker above the title; empty leaves it out. */
  eyebrow: string;
  legend: string;
  compareLabel: string;
  /** A stepper's + : `{name}` is the pick's title. */
  increase: string;
  /** A stepper's − . */
  decrease: string;
  /** The stepper's group and its count. */
  quantity: string;
};
export const QUICKVIEW_COPY: QuickviewCopy = {
  close: "Close",
  add: "Add to cart",
  eyebrow: "",
  legend: VOLUME_PICKER_COPY.legend,
  compareLabel: PRICE_COPY.compareLabel,
  increase: "Add {name}",
  decrease: "Remove {name}",
  quantity: "{name} quantity",
};

/**
 * The dialog before the sheet: the browser's dialog frame removed and the backdrop drawn; then the picker's and the
 * price's own critical rules, and the picks' rows.
 */
/** The picks' rows before the sheet: each product a row of a fixed minimum height, its stepper on one line. */
export const PICKS_CRITICAL =
  "[data-slot=item-group]{display:grid;gap:8px;margin:12px 0 0}[data-slot=item]{display:flex;align-items:center;gap:12px;min-block-size:48px}[data-slot=item-content]{flex:1 1 0;min-inline-size:0}" +
  "[data-slot=item-media] img{display:block;inline-size:40px;block-size:40px;object-fit:cover}[data-slot=quantity-stepper-group]{display:inline-flex;align-items:center}" +
  "[data-slot=quantity-stepper-input]{min-inline-size:2ch;text-align:center}[data-pick-status]{margin:4px 0 0}";

export const QUICKVIEW_CRITICAL =
  // The shared sheet draws the dialog as a fixed grid, which outranks the browser's own `display: none` on a closed
  // dialog; this rule outranks it back. Its insets start at 50% with a centring transform, so the ends are reset.
  ":host dialog[data-slot=dialog-content]:not([open]){display:none}dialog{margin:0;inset:auto;border:0;max-inline-size:none}" +
  "dialog::backdrop{background:var(--cui-scrim,color-mix(in oklab,var(--ec-dark-surface,oklch(20.46% 0 0)) 42%,transparent));backdrop-filter:blur(var(--cui-scrim-blur,8px))}" +
  "[data-slot=dialog-media]{grid-template:minmax(0,1fr)/minmax(0,1fr);overflow:hidden}[data-slot=dialog-media] img{display:block;inline-size:100%;block-size:100%;object-fit:contain}" +
  PICKS_CRITICAL +
  "@media (prefers-reduced-motion:reduce){dialog,dialog::backdrop{transition:none!important}}" +
  PRICE_CRITICAL +
  VOLUME_PICKER_CRITICAL;

const fill = (template: string, name: string) => template.replace(/\{name\}/g, name);
const MINUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>';
const PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>';

/**
 * One row per product with an `inline` stepper, as the React `Item` and `QuantityStepper` (a "pick your pack" builder is
 * items in a group). A step at a bound stays focusable and says so (aria-disabled, never `disabled`), so a keyboard user
 * who reached the bound keeps their place. A group's price, when it has one, sits under its legend. With `pending`, every
 * word and figure is a placeholder of its own line and no step can be reached: the group's pending form, as tall as drawn.
 */
export function pickGroupParts(group: QuickviewPickGroupHtml, copy: Partial<QuickviewCopy> = {}, pending = false): string {
  const words = { ...QUICKVIEW_COPY, ...copy };
  return pickGroup(group, words, pending);
}

function pickGroup(group: QuickviewPickGroupHtml, copy: QuickviewCopy, pending = false): string {
  const id = `picks-${group.key}`;
  const t = (value: string) => text(value, pending);
  const rows = group.items.map((item) => {
    const name = t(item.title);
    const atMax = pending || item.count >= item.max || !!item.unavailable;
    const step = (action: "pick" | "unpick", off: boolean, mark: string) =>
      el(
        "button",
        action === "pick" ? "quantity-stepper-increment" : "quantity-stepper-decrement",
        { type: "button", "data-action": action, "data-group": group.key, "data-value": item.value, "aria-label": fill(copy[action === "pick" ? "increase" : "decrease"], item.title), "aria-disabled": off ? "true" : undefined, tabindex: pending ? "-1" : undefined },
        mark,
      );
    return el(
      "div",
      "item",
      { "data-variant": "plain", "data-selected": item.count > 0, "data-disabled": !!item.unavailable },
      (item.image ? el("div", "item-media", { "data-variant": "inset", "aria-hidden": "true" }, el("img", null, { src: item.image.url, alt: "", loading: "lazy" })) : "") +
        el("div", "item-content", {}, el("div", "item-title", {}, name) + (item.unavailable ? el("div", "item-description", {}, t(item.unavailable)) : "")) +
        el(
          "div",
          "item-actions",
          {},
          el(
            "div",
            "quantity-stepper",
            { "data-size": "sm", "data-variant": "inline" },
            el(
              "div",
              "quantity-stepper-group",
              { role: "group", "aria-label": fill(copy.quantity, item.title) },
              step("unpick", pending || item.count <= 0, MINUS) + el("output", "quantity-stepper-input", { "aria-label": fill(copy.quantity, item.title) }, String(item.count)) + step("pick", atMax, PLUS),
            ),
          ),
        ),
    );
  });
  // A heading inside the tree names the group: no reference crosses the root.
  return (
    `<h3 id="${esc(id)}">${t(group.legend)}</h3>` +
    (group.status ? `<p data-pick-status>${t(group.status)}</p>` : "") +
    (group.price ? priceParts(group.price, { variant: "compact", size: "sm", copy: { compareLabel: copy.compareLabel }, pending }) : "") +
    el("div", "item-group", { role: "group", "aria-labelledby": id, "data-layout": "list", "aria-hidden": pending ? "true" : undefined }, rows.join(""))
  );
}

/**
 * The dialog's content without the `<dialog>` around it: the corner close, art, title, body (price, picker, picks) and
 * footer (the add button and what became of the last add). An element that keeps one `<dialog>` open across redraws
 * draws this into it; another family that opens the same dialog (a gift selector) composes its own body the same way.
 */
export function quickviewBody(view: QuickviewHtml, options: QuickviewHtmlOptions = {}): string {
  const copy = { ...QUICKVIEW_COPY, ...options.copy };
  const hasOptions = "pending" in view.options ? view.options.pending > 0 : view.options.length > 0;
  const picker = hasOptions ? volumePickerParts(view.options, { name: options.name, copy: { legend: copy.legend, compareLabel: copy.compareLabel } }) : "";
  const picks = (view.picks ?? []).map((g) => pickGroup(g, copy)).join("");
  const add = options.add ?? {};
  const lines = (options.messages ?? []).map((m) => `<p data-message="${m.tone}"${m.code ? ` data-code="${esc(m.code)}"` : ""} role="${m.tone === "critical" ? "alert" : "status"}">${esc(m.text)}</p>`).join("");
  return (
    el("button", "dialog-close-corner", { type: "button", command: "close", commandfor: "dialog", "aria-label": copy.close }, CLOSE) +
    (view.image ? el("div", "dialog-media", { "aria-hidden": "true" }, el("img", null, { src: view.image.url, alt: "" })) : "") +
    el(
      "div",
      "dialog-header",
      {},
      (copy.eyebrow ? el("span", "dialog-eyebrow", {}, esc(copy.eyebrow)) : "") +
        el("h2", "dialog-title", { id: "title" }, esc(view.title)) +
        (view.description ? el("p", "dialog-description", { id: "description" }, esc(view.description)) : ""),
    ) +
    el("div", "dialog-body", {}, priceParts(view.price, { variant: "display", size: "lg", copy: { compareLabel: copy.compareLabel } }) + picker + picks) +
    el(
      "div",
      "dialog-footer",
      {},
      el(
        "button",
        "button",
        { type: "button", "data-variant": "primary", "data-size": "xl", "data-block": true, "data-action": "add", "aria-disabled": add.disabled || add.busy ? "true" : undefined, "aria-busy": add.busy ? "true" : undefined },
        el("span", "button-label", {}, esc(add.label ?? copy.add)),
      ) + lines,
    )
  );
}

/**
 * The quickview family: a native `<dialog>` the element opens with `showModal()` (focus moves in, Escape closes, focus
 * returns to the opener). Its title names it from inside the same shadow tree; the corner button closes it as an
 * invoker command (`command="close"`), with no script and no form an Enter on a radio would submit; the body is the price,
 * the volume picker and any picks; the add button is the element's to wire. It renders closed.
 */
export function renderQuickview(view: QuickviewHtml, options: QuickviewHtmlOptions = {}): string {
  // The title and description are ids inside this shadow tree, never light-DOM text.
  return el("dialog", "dialog-content", { id: "dialog", "aria-labelledby": "title", "aria-describedby": view.description ? "description" : undefined }, quickviewBody(view, options)) + live();
}
