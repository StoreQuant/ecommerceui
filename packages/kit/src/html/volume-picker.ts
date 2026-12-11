import { el, esc, live, text } from "./internal";
import { priceParts, PRICE_COPY, type PriceHtml } from "./price";

/** One choice, as the caller formatted it. */
export type VolumePickerOptionHtml = {
  /** What the form submits when this option is chosen. */
  value: string;
  /** The option's name, such as "2 bags". */
  title: string;
  /** A line under the title, such as "$29.30 / bag". */
  description?: string | null | undefined;
  /** A badge pinned to the card's edge, such as "Best value". */
  label?: string | null | undefined;
  /** Null for an option that cannot be bought: no price is shown, only its `unavailable` reason. */
  price: PriceHtml | null;
  selected: boolean;
  /** Why the option cannot be chosen; it is shown and announced, never chosen. */
  unavailable?: string | null | undefined;
};

export type VolumePickerHtmlOptions = {
  /** `cards` is a list of selector cards with a radio mark; `buttons` a grid of compact cards with no mark. */
  layout?: "cards" | "buttons" | undefined;
  /** Columns for `buttons` (default: one per option, at most 4). */
  columns?: 1 | 2 | 3 | 4 | undefined;
  /** The radios' form name. */
  name?: string | undefined;
  copy?: Partial<VolumePickerCopy> | undefined;
  /**
   * An add button under the options (`data-action="add"`, the element's to wire); none leaves it out. `"pending"` is its
   * box with a placeholder for its words, held and hidden, for a form whose button words are not known yet (skeleton placeholder).
   */
  add?: { label: string; busy?: boolean | undefined; disabled?: boolean | undefined } | "pending" | null | undefined;
  /** Draws these options with a placeholder for each word and figure: the picker's pending form, as tall as it is drawn (skeleton placeholder). */
  pending?: boolean | undefined;
  /** Lines under the button: what became of the last add (`critical` is announced as an alert, `success` as a status). */
  messages?: ReadonlyArray<{ text: string; tone: "critical" | "success"; code?: string | undefined }> | undefined;
};

export type VolumePickerCopy = {
  /** Names the group of options; the internal `<legend>`. */
  legend: string;
  /** Shows the legend above the options instead of only announcing it. */
  legendVisible: boolean;
  compareLabel: string;
  /** Announced while the options are being worked out. */
  pending: string;
};
export const VOLUME_PICKER_COPY: VolumePickerCopy = {
  legend: "Choose a bundle",
  legendVisible: false,
  compareLabel: PRICE_COPY.compareLabel,
  pending: "Loading options",
};

/**
 * Before the sheet: the fieldset loses its browser frame, cards keep their row and a fixed minimum height, and the
 * native radio is drawn as the library's dot. The checked dot outranks the shared sheet's checked fill, which a native
 * input cannot hold as a child mark. The add button sits one group gap under the cards, outranking the sheet's reset of
 * every button's margin (`:host :where(button[data-slot])`).
 */
export const VOLUME_PICKER_CRITICAL =
  "fieldset{margin:0;padding:0;border:0;min-inline-size:0}legend{padding:0;margin:0 0 8px}" +
  "[data-slot=selector-group]{display:grid;gap:8px}" +
  "[data-slot=selector-card]{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;min-block-size:64px;padding:12px 16px;border:1px solid;border-radius:8px}" +
  ":where([data-slot=selector-card-content],[data-slot=selector-card-title],[data-slot=selector-card-description],[data-slot=selector-card-aside]){display:block}" +
  "[data-slot=selector-card-content]{flex:1 1 0;min-inline-size:0}[data-slot=selector-card][data-pending]{border-color:transparent;background:var(--cui-muted,var(--ec-surface,oklch(98.51% 0 0)))}" +
  "[data-pending] input[data-slot=selector-card-indicator]{visibility:hidden}" +
  // A select-only picker (`mode="select"` on its host) draws no prices and no button: its pending form neither.
  ":host([mode=select]) :is([data-pending] [data-slot=selector-card-aside],[data-action=add][data-pending]){display:none}" +
  "input[data-slot=selector-card-indicator]{appearance:none;margin:0;flex:none;inline-size:18px;block-size:18px;border:1px solid;border-radius:50%}" +
  ":host [data-action=add]{margin-block-start:var(--cui-group-gap,var(--cui-space-3,calc(var(--cui-spacing,4px)*3)));min-block-size:56px;inline-size:100%}[data-message]{margin:8px 0 0}[data-message=critical]{color:var(--cui-danger,var(--ec-savings-fg,oklch(49% 0.19 24)))}[data-message=success]{color:var(--cui-positive,var(--ec-positive-fg,oklch(45% 0.12 160)))}" +
  ":host input[data-slot=selector-card-indicator]:checked{background:radial-gradient(circle,var(--cui-selected-foreground,var(--ec-brand-fg,oklch(100% 0 0))) 0 21%,var(--cui-selected,var(--ec-selected-border,var(--ec-brand,oklch(17.76% 0 0)))) 22%)}";

function card(option: VolumePickerOptionHtml, layout: "cards" | "buttons", name: string | undefined, copy: VolumePickerCopy, pending: boolean): string {
  const t = (value: string) => text(value, pending);
  const disabled = pending || !!option.unavailable;
  // The title names the radio and the other parts describe it, as in the React card. The ids live in this shadow
  // tree, so the reference never crosses a root (decision "Accessible names stay inside the shadow tree").
  const id = (part: string) => `option-${option.value}-${part}`;
  const described = [option.label && id("label"), (option.description || option.unavailable) && id("description"), option.price && id("price")].filter(Boolean).join(" ");
  // A pending card is the same card with nothing to choose: its radio held, hidden and out of the tab order.
  const radio = el("input", "selector-card-indicator", {
    type: "radio",
    name: pending ? undefined : name,
    value: option.value,
    checked: !pending && option.selected,
    disabled,
    tabindex: pending ? "-1" : undefined,
    "aria-labelledby": pending ? undefined : id("title"),
    "aria-describedby": pending ? undefined : described,
    "data-appearance": "dot",
    "data-hidden": layout === "buttons",
    class: layout === "buttons" ? "cui-sr-only" : undefined,
  });
  const badge = option.label
    ? el("span", "selector-card-label", { "data-position": "top-end", "data-placement": "overlap" }, el("span", "badge", { id: id("label"), "data-variant": "solid", "data-shape": "pill", "data-size": "sm" }, t(option.label)))
    : "";
  const content = el(
    "span",
    "selector-card-content",
    { "data-justify": layout === "buttons" ? "center" : undefined },
    el("span", "selector-card-title", { id: id("title") }, t(option.title)) +
      (option.description || option.unavailable
        ? el("span", "selector-card-description", { id: id("description") }, t([option.description, option.unavailable].filter(Boolean).join(" · ")))
        : ""),
  );
  const aside =
    option.price === null
      ? ""
      : el("span", "selector-card-aside", { id: id("price") }, priceParts(option.price, { tag: "span", variant: "compact", align: layout === "buttons" ? "center" : "end", copy: { compareLabel: copy.compareLabel }, pending }));
  // The label is the card: a click anywhere chooses the radio, and its checked and disabled look come from the radio
  // itself (`label:has(> input:checked)`), so it is right before any script runs.
  return el(
    "label",
    "selector-card",
    {
      "data-value": option.value,
      "data-size": layout === "buttons" ? "sm" : "md",
      "data-orientation": layout === "buttons" ? "column" : "row",
      "data-align": "center",
      "data-pending": pending,
      "aria-hidden": pending ? "true" : undefined,
    },
    radio + badge + content + aside,
  );
}

/** The add button: a held one stays focusable and says why through the messages (aria-disabled, never `disabled`). */
export function addButton(add: NonNullable<VolumePickerHtmlOptions["add"]>): string {
  const pending = add === "pending";
  const held = pending || add.disabled || add.busy;
  return el(
    "button",
    "button",
    {
      type: "button",
      "data-variant": "primary",
      "data-size": "lg",
      "data-block": true,
      "data-action": "add",
      "aria-disabled": held ? "true" : undefined,
      "aria-busy": !pending && add.busy ? "true" : undefined,
      "data-pending": pending,
      "aria-hidden": pending ? "true" : undefined,
      tabindex: pending ? "-1" : undefined,
    },
    el("span", "button-label", {}, text(pending ? "" : add.label, pending)),
  );
}

/**
 * The volume picker family: one choice among option cards, a native radio group inside a `<fieldset>` named by its own
 * `<legend>`. While the options are being worked out (an experiment's skeleton, a refused snapshot), pass them with
 * `pending`: their cards, drawn with no words or figures, exactly as tall as the picker drawn; or the option count when
 * their shape is not known.
 */
export function renderVolumePicker(options: readonly VolumePickerOptionHtml[] | { pending: number }, settings: VolumePickerHtmlOptions = {}): string {
  const { add, messages = [] } = settings;
  return volumePickerParts(options, settings) + (add ? addButton(add) : "") + messageLines(messages) + live();
}

/** What became of the last add, one line each: `critical` is announced as an alert, `success` as a status. */
export function messageLines(messages: NonNullable<VolumePickerHtmlOptions["messages"]>): string {
  return messages.map((m) => `<p data-message="${m.tone}"${m.code ? ` data-code="${esc(m.code)}"` : ""} role="${m.tone === "critical" ? "alert" : "status"}">${esc(m.text)}</p>`).join("");
}

/** The picker without its live node, for a family that holds one picker among other parts (the quickview). */
export function volumePickerParts(options: readonly VolumePickerOptionHtml[] | { pending: number }, settings: VolumePickerHtmlOptions = {}): string {
  const { layout = "cards", name } = settings;
  const copy = { ...VOLUME_PICKER_COPY, ...settings.copy };
  const pending = "pending" in options || settings.pending === true;
  // A shape not known: that many cards with a title and an amount.
  const shaped: readonly VolumePickerOptionHtml[] =
    "pending" in options ? Array.from({ length: options.pending }, (_, i) => ({ value: String(i), title: "", price: { amount: "" }, selected: false })) : options;
  const columns = layout === "buttons" ? (settings.columns ?? Math.min(4, Math.max(1, shaped.length))) : 1;
  const group = {
    "data-layout": layout === "buttons" ? "grid" : "list",
    "data-columns": layout === "buttons" ? columns : undefined,
    style: `--_cui-columns:${columns}`,
    "aria-busy": pending ? "true" : undefined,
    "data-pending": pending,
  };
  const legend = `<legend${copy.legendVisible ? "" : ' class="cui-sr-only"'}>${esc(pending ? copy.pending : copy.legend)}</legend>`;
  return el("fieldset", "selector-group", group, legend + shaped.map((option) => card(option, layout, name, copy, pending)).join(""));
}
