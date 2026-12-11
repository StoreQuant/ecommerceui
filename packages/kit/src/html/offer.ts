import { CHECK, LOCK, compareAt, el, esc, live, SKELETON, text } from "./internal";
import { priceParts, PRICE_COPY, PRICE_CRITICAL, type PriceHtml } from "./price";
import { pickGroupParts, PICKS_CRITICAL, QUICKVIEW_COPY, type QuickviewPickGroupHtml } from "./quickview";
import { REWARDS_CRITICAL } from "./rewards";
import { addButton, messageLines, volumePickerParts, VOLUME_PICKER_CRITICAL, type VolumePickerOptionHtml } from "./volume-picker";

/** One way to buy (a subscription, once), as the caller named it. */
export type OfferPurchaseHtml = { value: string; title: string; selected: boolean };

/** A product a shopper may add beside the option, priced as the caller formatted it ("+$23.95"). */
export type OfferAddOnHtml = { value: string; title: string; price: string; checked: boolean; unavailable?: string | null | undefined };

/** A gift the option ships, with its claimed value; `unlocked` when the choice earns it. */
export type OfferGiftHtml = { title: string; value?: string | null | undefined; unlocked: boolean };

export type OfferHtml = {
  /** The ways to buy; fewer than two leaves the toggle out. */
  purchase?: readonly OfferPurchaseHtml[] | undefined;
  /** The options to choose among, or their count while their shape is not known. */
  options: readonly VolumePickerOptionHtml[] | { pending: number };
  /** Products to pick units of (a pool's variants, a builder's groups). */
  picks?: readonly QuickviewPickGroupHtml[] | undefined;
  /** A line over the picks, such as a builder's "3 of 10 chosen". */
  status?: string | null | undefined;
  addOns?: readonly OfferAddOnHtml[] | undefined;
  gifts?: readonly OfferGiftHtml[] | undefined;
  /** What the choice costs; `"pending"` while it is being worked out, null when there is none to show. */
  total: PriceHtml | "pending" | null;
};

export type OfferCopy = {
  /** Names the ways to buy. */
  purchase: string;
  /** Names the options. */
  legend: string;
  /** Names the add-ons. */
  addOns: string;
  /** Names the gifts. */
  gifts: string;
  /** Before the total. */
  total: string;
  /** A gift the choice earns, and one it does not. */
  free: string;
  locked: string;
  /** Announced before a gift's struck value. */
  value: string;
  compareLabel: string;
  increase: string;
  decrease: string;
  quantity: string;
};
export const OFFER_COPY: OfferCopy = {
  purchase: "Purchase",
  legend: "Options",
  addOns: "Add-ons",
  gifts: "Gifts",
  total: "Total",
  free: "Free",
  locked: "Locked",
  value: "Value",
  compareLabel: PRICE_COPY.compareLabel,
  increase: QUICKVIEW_COPY.increase,
  decrease: QUICKVIEW_COPY.decrease,
  quantity: QUICKVIEW_COPY.quantity,
};

export type OfferHtmlOptions = {
  /** The option radios' form name; the purchase radios take `<name>-purchase`, the add-ons `<name>-add-on`. */
  name?: string | undefined;
  copy?: Partial<OfferCopy> | undefined;
  /** The add button, as the picker's (`"pending"` is its box with no words). */
  add?: { label: string; busy?: boolean | undefined; disabled?: boolean | undefined } | "pending" | undefined;
  /** Why the choice cannot be bought yet, under the button; not an alert. */
  blocked?: string | null | undefined;
  messages?: ReadonlyArray<{ text: string; tone: "critical" | "success"; code?: string | undefined }> | undefined;
  /** Every word and figure a placeholder of its own line: the offer's pending form, as tall as it is drawn. */
  pending?: boolean | undefined;
};

/**
 * Before the sheet: the parts in one column at the library's group gap, the add-on checkbox drawn as the library's box
 * (a native input holds no mark), the gifts as rows, and the total beside its label. Then the picker's, the price's, the
 * picks' and the gift rows' own rules.
 */
export const OFFER_CRITICAL =
  "[data-offer]{display:grid;gap:var(--cui-group-gap,12px)}[data-offer-parts]{display:grid;gap:8px}" +
  "[data-slot=checkbox]{display:flex;align-items:center;gap:8px;min-block-size:32px}[data-slot=checkbox-content]{display:flex;flex-wrap:wrap;gap:4px 8px}" +
  "input[data-slot=checkbox-control]{appearance:none;margin:0;flex:none;inline-size:18px;block-size:18px;border:1px solid;border-radius:4px}" +
  ":host input[data-slot=checkbox-control]:checked{background:var(--cui-selected,var(--ec-selected-border,var(--ec-brand,oklch(17.76% 0 0))));box-shadow:inset 0 0 0 3px var(--cui-selected-foreground,var(--ec-brand-fg,oklch(100% 0 0)))}" +
  "[data-total]{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}[data-offer] :is([data-message],[data-picks-status]){margin:0}" +
  VOLUME_PICKER_CRITICAL +
  PRICE_CRITICAL +
  PICKS_CRITICAL +
  REWARDS_CRITICAL;

function addOn(item: OfferAddOnHtml, name: string, pending: boolean): string {
  const id = `add-on-${item.value}`;
  return el(
    "label",
    "checkbox",
    { "data-size": "md", "data-disabled": pending || !!item.unavailable, "aria-hidden": pending ? "true" : undefined },
    el("input", "checkbox-control", {
      type: "checkbox",
      name: pending ? undefined : name,
      value: item.value,
      checked: !pending && item.checked,
      disabled: pending || !!item.unavailable,
      tabindex: pending ? "-1" : undefined,
      "aria-describedby": pending ? undefined : `${id}-price`,
    }) +
      el(
        "span",
        "checkbox-content",
        {},
        el("span", "checkbox-label", {}, text(item.title, pending)) +
          el("span", "checkbox-description", { id: `${id}-price` }, text([item.price, item.unavailable].filter(Boolean).join(" · "), pending)),
      ),
  );
}

/** The gifts as the rewards' stacked rows: a check or a lock, the gift and its struck value, and whether it is earned. */
function gift(item: OfferGiftHtml, copy: OfferCopy, pending: boolean): string {
  return el(
    "li",
    "gift-item",
    {},
    el(
      "div",
      "gift",
      { "data-variant": "list", "data-unlocked": item.unlocked },
      el("span", "gift-media", { "aria-hidden": "true" }, el("span", "gift-art", {}) + el("span", "gift-state", { "data-state": item.unlocked ? "included" : "locked" }, item.unlocked ? CHECK : LOCK)) +
        el("span", "gift-title", {}, pending ? SKELETON : esc(item.title) + (item.value ? ` ${compareAt(copy.value, item.value)}` : "")) +
        el("span", "gift-status", {}, text(item.unlocked ? copy.free : copy.locked, pending)),
    ),
  );
}

/**
 * The whole buy box of one offer, composed from the families' parts: the ways to buy and the options (the volume
 * picker's radios), the picks (the quickview's steppers), the add-ons (native checkboxes), the gifts (the rewards' rows),
 * the total (the price family) and the add button with what became of the last add. Nothing here formats or computes
 * a value; every figure is the caller's.
 */
export function renderOffer(offer: OfferHtml, options: OfferHtmlOptions = {}): string {
  const copy = { ...OFFER_COPY, ...options.copy };
  const pending = options.pending === true;
  const name = options.name ?? "offer";
  const purchase =
    offer.purchase && offer.purchase.length > 1
      ? volumePickerParts(
          offer.purchase.map((p) => ({ value: p.value, title: p.title, price: null, selected: p.selected })),
          { layout: "buttons", name: `${name}-purchase`, copy: { legend: copy.purchase }, pending },
        )
      : "";
  const cards = volumePickerParts(offer.options, { name, copy: { legend: copy.legend, compareLabel: copy.compareLabel }, pending });
  const picks =
    (offer.status ? `<p data-picks-status>${text(offer.status, pending)}</p>` : "") +
    (offer.picks ?? []).map((g) => pickGroupParts(g, { compareLabel: copy.compareLabel, increase: copy.increase, decrease: copy.decrease, quantity: copy.quantity }, pending)).join("");
  const addOns = offer.addOns?.length
    ? el("div", null, { role: "group", "aria-label": copy.addOns, "data-offer-parts": true }, offer.addOns.map((a) => addOn(a, `${name}-add-on`, pending)).join(""))
    : "";
  const gifts = offer.gifts?.length ? el("ul", "gift-list", { "data-variant": "list", "aria-label": copy.gifts }, offer.gifts.map((g) => gift(g, copy, pending)).join("")) : "";
  const total =
    offer.total === null
      ? ""
      : el("div", null, { "data-total": true }, `<span data-total-label>${text(copy.total, pending)}</span>` + priceParts(offer.total, { variant: "display", size: "md", copy: { compareLabel: copy.compareLabel }, pending }));
  const blocked = options.blocked ? `<p data-message="blocked">${text(options.blocked, pending)}</p>` : "";
  return (
    el(
      "div",
      null,
      { "data-offer": true, "aria-busy": pending ? "true" : undefined, "data-pending": pending },
      purchase + cards + picks + addOns + gifts + total + (options.add ? addButton(options.add) : "") + blocked + messageLines(options.messages ?? []),
    ) + live()
  );
}
