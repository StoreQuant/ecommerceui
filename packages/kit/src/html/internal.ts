/* ---------------------------------------------------------------------------------------------
 * What every renderer shares: escaping, the slot/part pair, the marks, the live node. Nothing here
 * formats or computes a value; renderers take strings the caller formatted.
 * ------------------------------------------------------------------------------------------- */

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Text or an attribute value, escaped for HTML. */
export const esc = (value: string | number): string => String(value).replace(/[&<>"']/g, (c) => ENTITIES[c]!);

type AttrValue = string | number | boolean | null | undefined;

/** ` name="value"` pairs; `true` writes a bare attribute, `false`, null and undefined write nothing. */
export function attrs(values: Record<string, AttrValue>): string {
  let out = "";
  for (const [name, value] of Object.entries(values)) {
    if (value === undefined || value === null || value === false) continue;
    out += value === true ? ` ${name}` : ` ${name}="${esc(value)}"`;
  }
  return out;
}

const VOID = new Set(["img", "input"]);

/** An element whose `part` equals its `data-slot`, as in every React part (decision 614). */
export function el(tag: string, slot: string | null, values: Record<string, AttrValue>, inner = ""): string {
  const own = slot ? attrs({ "data-slot": slot, part: slot }) : "";
  return VOID.has(tag) ? `<${tag}${own}${attrs(values)}>` : `<${tag}${own}${attrs(values)}>${inner}</${tag}>`;
}

/** The library's marks, on the same 16-unit grid as lib/icons.tsx. Decorative. */
const icon = (weight: number, body: string) =>
  `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
export const CHECK = icon(1.5, '<path d="M3.5 8.5 6.5 11.5 12.5 4.5"/>');
export const CLOSE = icon(1.5, '<path d="m4 4 8 8m0-8-8 8"/>');
export const LOCK = icon(1.5, '<rect x="3.5" y="7" width="9" height="7" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/>');

export const srOnly = (text: string) => `<span class="cui-sr-only">${esc(text)}</span>`;

/**
 * The root's own polite live region. The element writes a change into it (a new price, a tier reached); a renderer
 * leaves it empty, so a first paint announces nothing.
 */
export const live = () => el("span", null, { class: "cui-sr-only", "data-live": true, "aria-live": "polite", "aria-atomic": "true" });

/**
 * A placeholder for a part's text: one line of the part's own type (a non-breaking space, drawn as a bar), so a pending
 * part is exactly as tall as the words it stands for and a pending family exactly as tall as the drawn one (skeleton placeholder).
 */
export const SKELETON = '<span data-skeleton aria-hidden="true">&#160;</span>';

/** A part's words, or its placeholder when the family is drawn pending: the shape without a word or figure. */
export const text = (value: string, pending: boolean) => (pending ? SKELETON : esc(value));

/** The struck original price: the words first, since strikethrough is not announced (lib/compare-at.tsx). */
export const compareAt = (label: string, value: string) => `${srOnly(`${label} `)}<s>${esc(value)}</s>`;
