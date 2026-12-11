import { trackFraction } from "../primitives/_lib/progress";
import { CHECK, LOCK, SKELETON, el, esc, live, srOnly, text } from "./internal";

/** One reward tier, as the caller formatted it. Whether it is reached is the caller's call. */
export type RewardTierHtml = {
  /** The tier's name, such as "2 bags". */
  label: string;
  /** A quiet line, usually the tier's price: "$29.30 / bag". */
  note?: string | null | undefined;
  /** What the tier adds: "+ Free shaker ($12.00 value)". */
  bonus?: string | null | undefined;
  /** A callout above the tier: "Best deal". */
  badge?: string | null | undefined;
  /** Optional fill role for the stacked gift badge (`sale` default in CSS, `solid`, or `accent`). */
  badgeVariant?: "sale" | "solid" | "accent" | undefined;
  status: "complete" | "current" | "upcoming";
};

export type RewardsHtml = {
  tiers: readonly RewardTierHtml[];
  /** Where the shopper is, in the units of `stops` (a unit count): draws the bar in the horizontal layout. */
  value?: number | undefined;
  /** What each tier's marker stands for, one per tier, in order. */
  stops?: readonly number[] | undefined;
  /**
   * The bar's value text, such as "Add 2 more to unlock Free shipping"; `complete` once nothing is ahead (the success
   * state). Shown above the tiers, in either layout.
   */
  message?: { text: string; complete?: boolean | undefined } | null | undefined;
};

export type RewardsHtmlOptions = {
  /** `auto` stacks the tiers above three, where a row of them no longer fits a buy box. */
  layout?: "auto" | "horizontal" | "stacked" | undefined;
  copy?: Partial<RewardsCopy> | undefined;
  /** Draws these tiers with a placeholder for each word and figure: the family's pending form, as tall as it is drawn (skeleton placeholder). */
  pending?: boolean | undefined;
};

export type RewardsCopy = {
  /** Names the tiers. */
  label: string;
  /** Announced after a reached tier. */
  reached: string;
  /** Announced after a tier not reached yet. */
  locked: string;
  /** Announced while the tiers are being worked out. */
  pending: string;
};
export const REWARDS_COPY: RewardsCopy = { label: "Rewards", reached: "Unlocked", locked: "Locked", pending: "Loading rewards" };

/** Tiers keep their columns or rows at a fixed height before the sheet arrives. */
export const REWARDS_CRITICAL =
  "ol,ul{margin:0;padding:0;list-style:none}[data-slot=reward-progress-list]{display:flex}[data-slot=reward-progress-step]{flex:1 1 0;min-inline-size:0;min-block-size:88px;text-align:center}" +
  "[data-slot=gift-list]{display:grid;gap:8px}[data-slot=gift]{display:flex;align-items:center;gap:12px}" +
  "[data-slot=reward-progress-message]{margin:0 0 8px;min-block-size:1.5em}svg{inline-size:16px;block-size:16px}";

const stackedOf = (count: number, layout: RewardsHtmlOptions["layout"]) => (layout === "auto" || layout === undefined ? count > 3 : layout === "stacked");

/**
 * The rewards family: the offer's tiers and what each unlocks. Horizontal is the React `RewardProgress layout="tiers"`
 * (markers over a bar); stacked is a `GiftList variant="list"` with one row per tier, a lock or a check before it.
 * Neither is a control. While the tiers are being worked out, pass them with `pending` (their shape, drawn with no
 * words or figures, as tall as drawn), or the tier count when their shape is not known.
 */
export function renderRewards(rewards: RewardsHtml | { pending: number }, options: RewardsHtmlOptions = {}): string {
  const copy = { ...REWARDS_COPY, ...options.copy };
  const pending = "pending" in rewards || options.pending === true;
  // A shape not known: that many tiers with a name, under the value text.
  const shaped: RewardsHtml =
    "pending" in rewards ? { tiers: Array.from({ length: rewards.pending }, () => ({ label: "", status: "upcoming" as const })), message: { text: "" } } : rewards;
  const t = (value: string) => text(value, pending);
  const { tiers } = shaped;
  const busy = { "aria-busy": pending ? "true" : undefined, "data-pending": pending };
  const message = shaped.message ? el("p", "reward-progress-message", { "data-complete": shaped.message.complete === true, "data-pending": pending }, t(shaped.message.text)) : "";
  const state = (tier: RewardTierHtml) => (pending ? "" : srOnly(`, ${tier.status === "upcoming" ? copy.locked : copy.reached}`));
  const label = pending ? `${copy.label}: ${copy.pending}` : copy.label;
  if (stackedOf(tiers.length, options.layout)) {
    const rows = tiers.map((tier) => {
      const unlocked = tier.status !== "upcoming";
      return el(
        "li",
        "gift-item",
        { "aria-current": !pending && tier.status === "current" ? "step" : undefined },
        el(
          "div",
          "gift",
          { "data-variant": "list", "data-unlocked": unlocked },
          el("span", "gift-media", { "aria-hidden": "true" }, el("span", "gift-art", {}) + el("span", "gift-state", { "data-state": unlocked ? "included" : "locked" }, unlocked ? CHECK : LOCK)) +
            el("span", "gift-title", {}, pending ? SKELETON : esc(tier.label) + (tier.bonus ? ` ${esc(tier.bonus)}` : "") + state(tier)) +
            (tier.badge ? el("span", "gift-badge", { "data-variant": tier.badgeVariant }, el("span", "gift-badge-label", {}, t(tier.badge))) : "") +
            (tier.note ? el("span", "gift-status", {}, t(tier.note)) : ""),
        ),
      );
    });
    return el("div", "gift-panel", { role: "group", "aria-label": label, ...busy }, message + el("ul", "gift-list", { "data-variant": "list", "aria-hidden": pending ? "true" : undefined }, rows.join(""))) + live();
  }
  const fill = shaped.value !== undefined && shaped.stops ? trackFraction(shaped.value, shaped.stops) : null;
  const bar =
    fill === null
      ? ""
      : el("span", "reward-progress-bar", { "aria-hidden": "true" }, el("span", "reward-progress-fill", { style: `--_cui-progress:${Math.min(1, Math.max(0, fill)) * 100}%` }));
  const steps = tiers.map((tier) =>
    el(
      "li",
      "reward-progress-step",
      { "data-status": tier.status, "aria-current": !pending && tier.status === "current" ? "step" : undefined },
      (tier.badge ? el("span", "reward-progress-badge", {}, t(tier.badge)) : "") +
        el("span", "reward-progress-marker", {}, el("span", "reward-progress-marker-content", { "aria-hidden": "true" }, tier.status === "upcoming" ? LOCK : CHECK)) +
        el("span", "reward-progress-label", {}, t(tier.label) + state(tier)) +
        (tier.note ? el("span", "reward-progress-note", {}, t(tier.note)) : "") +
        (tier.bonus ? el("span", "reward-progress-bonus", {}, t(tier.bonus)) : ""),
    ),
  );
  // The value text sits above the tiers, outside the container whose bar is drawn at its top.
  return (
    message +
    el(
      "div",
      "reward-progress",
      { role: "group", "aria-label": label, ...busy, "data-layout": "tiers", "data-variant": "filled", "data-size": "md", style: `--_cui-reward-progress-count:${tiers.length}` },
      bar + el("ol", "reward-progress-list", { "aria-hidden": pending ? "true" : undefined }, steps.join("")),
    ) + live()
  );
}
