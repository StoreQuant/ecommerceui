import { el, live, srOnly, text } from "./internal";

/** One quantity tier, as the caller formatted it. */
export type VolumeTableRowHtml = {
  /** The start of the row, such as "4 bottles · $33.74 each". */
  tier: string;
  /** Plain text at the end, such as "15% off". */
  value?: string | null | undefined;
  /** A small tag at the end, such as "Free shipping". */
  label?: string | null | undefined;
  labelTone?: "positive" | "urgency" | "neutral" | undefined;
  /** The tier the shopper's current choice falls in. */
  selected?: boolean | undefined;
};

export type VolumeTableHtmlOptions = {
  copy?: Partial<VolumeTableCopy> | undefined;
  /** Draws these rows with a placeholder for each word and figure: the table's pending form, as tall as it is drawn (skeleton placeholder). */
  pending?: boolean | undefined;
};

export type VolumeTableCopy = {
  /** The dark band on top; it names the list of tiers. Empty leaves the band out and names the list with `label`. */
  header: string;
  /** The list's name when there is no header. */
  label: string;
  /** Announced after the tier the current choice falls in. */
  current: string;
  /** Announced while the tiers are being worked out. */
  pending: string;
};
export const VOLUME_TABLE_COPY: VolumeTableCopy = { header: "Buy more, save more", label: "Quantity pricing", current: "Your choice", pending: "Loading prices" };

/** Rows at a fixed height before the sheet arrives. */
export const VOLUME_TABLE_CRITICAL =
  "[data-slot=volume-table]{overflow:hidden;border:1px solid;border-radius:8px}[data-slot=volume-table-header]{padding:12px 16px;text-align:center}" +
  "ul{margin:0;padding:0;list-style:none}" +
  "[data-slot=volume-table-row]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px;line-height:1.25}";

/**
 * The volume table family: a reference list of quantity tiers under a dark header (the React `VolumeTable` with
 * `VolumeTableRow` rows). It is not a control; the row the current choice falls in is highlighted and announced.
 * While the tiers are being worked out, pass them with `pending` (their shape, drawn with no words or figures), or the
 * row count when their shape is not known.
 */
export function renderVolumeTable(rows: readonly VolumeTableRowHtml[] | { pending: number }, options: VolumeTableHtmlOptions = {}): string {
  const copy = { ...VOLUME_TABLE_COPY, ...options.copy };
  const pending = "pending" in rows || options.pending === true;
  const shaped: readonly VolumeTableRowHtml[] = "pending" in rows ? Array.from({ length: rows.pending }, () => ({ tier: "" })) : rows;
  const t = (value: string) => text(value, pending);
  const header = copy.header ? el("div", "volume-table-header", { id: "header" }, t(copy.header)) : "";
  // The header names the list through an id inside this shadow tree; nothing points across the root.
  const list = pending
    ? { "aria-hidden": "true" }
    : { role: "list", "aria-labelledby": copy.header ? "header" : undefined, "aria-label": copy.header ? undefined : copy.label };
  const items = shaped.map((row) =>
    el(
      "li",
      "volume-table-row",
      { "data-selected": !pending && !!row.selected, "aria-current": !pending && row.selected ? "true" : undefined },
      el("span", "volume-table-tier", {}, t(row.tier) + (!pending && row.selected ? srOnly(`, ${copy.current}`) : "")) +
        (row.value ? el("span", "volume-table-value", {}, t(row.value)) : "") +
        (row.label ? el("span", "volume-table-label", { "data-tone": row.labelTone ?? "positive" }, t(row.label)) : ""),
    ),
  );
  return (
    el("div", "volume-table", { "aria-busy": pending ? "true" : undefined, "data-pending": pending }, header + (pending ? srOnly(copy.pending) : "") + el("ul", null, list, items.join(""))) + live()
  );
}
