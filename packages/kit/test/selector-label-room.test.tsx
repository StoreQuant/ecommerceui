// SelectorGroup edge-label room: the row gap grows only where a card sits above or below a label at the current width.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  SelectorCard,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
  type SelectorCardLabelProps,
  type SelectorGroupProps,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const SHEET = ["styles/ec-theme.tokens.css", "styles/tokens.css", "primitives/base.css", "primitives/badge.css", "selectors/selector.css"]
  .map(css)
  .join("\n");

type Label = Pick<SelectorCardLabelProps, "position" | "placement">;
type Scene = Pick<SelectorGroupProps, "layout" | "columns" | "spacing"> & {
  /** Card number (from 1) to its label. */
  labels: Record<number, Label>;
  cards: number;
  heading?: boolean;
  column?: boolean;
  extra?: boolean;
};

function scene({ labels, cards, heading, column, extra, layout = "grid", ...group }: Scene) {
  const items: ReactNode[] = Array.from({ length: cards }, (_, index) => {
    const label = labels[index + 1];
    return h(
      SelectorCard,
      { key: index, value: String(index), orientation: column ? "column" : "row" },
      h(SelectorCardIndicator, { hidden: true }),
      h(SelectorCardTitle, null, index === 0 && column ? "A longer title that wraps" : "Pack"),
      extra ? h(SelectorCardExtra, null, "Ships free") : null,
      label ? h(SelectorCardLabel, { position: "top-center", ...label, children: "Best" }) : null,
    );
  });
  return renderToStaticMarkup(
    h(SelectorGroup, { "aria-label": "Pack", defaultValue: "0", layout, ...group }, heading ? h(SelectorGroupHeading, null, "Choose") : null, items),
  );
}

type Layout = {
  /** Cards per row, top to bottom. */
  rows: number[];
  /** The gap above each row after the first. */
  rowGaps: number[];
  /** The gap between the first two cards of the first row, when it holds two. */
  columnGap: number | null;
  headingGap: number | null;
  /** Every row's cards share a top and a height. */
  aligned: boolean;
  container: string;
  width: number;
  /** The gap after the last card, down to an element that follows the group. */
  tail: number;
};

const MEASURE = `(() => {
  const group = document.querySelector('[data-slot="selector-group"]');
  const round = (value) => Math.round(value * 100) / 100;
  const rects = [...group.querySelectorAll(':scope > [data-slot="selector-card"]')].map((card) => card.getBoundingClientRect());
  const rows = [];
  for (const rect of rects) {
    const row = rows.find((entry) => Math.abs(entry[0].top - rect.top) < 0.5);
    if (row) row.push(rect);
    else rows.push([rect]);
  }
  const heading = group.querySelector(':scope > [data-slot="selector-group-heading"]');
  const bottom = (row) => Math.max(...row.map((rect) => rect.bottom));
  return {
    rows: rows.map((row) => row.length),
    rowGaps: rows.slice(1).map((row, index) => round(row[0].top - bottom(rows[index]))),
    columnGap: rows[0].length > 1 ? round(rows[0][1].left - rows[0][0].right) : null,
    headingGap: heading ? round(rows[0][0].top - heading.getBoundingClientRect().bottom) : null,
    aligned: rows.every((row) => row.every((rect) => Math.abs(rect.height - row[0].height) < 0.5)),
    container: getComputedStyle(group).containerType,
    width: round(group.getBoundingClientRect().width),
    tail: round(document.querySelector("#after").getBoundingClientRect().top - bottom(rows.at(-1))),
  };
})()`;

describe("SelectorGroup edge-label room", () => {
  let browser: any;
  let page: any;

  beforeAll(async () => {
    const { chromium } = await import("playwright");
    browser = await chromium.launch({ channel: "chrome" });
    page = await browser.newPage();
  }, 30_000);

  afterAll(async () => {
    if (browser) await browser.close();
  });

  const layout = async (options: Scene, width: number, wrapper = "display: block"): Promise<Layout> => {
    await page.setContent(
      `<!doctype html><html><head><style>${SHEET}</style></head><body style="margin: 0">` +
        `<div style="inline-size: ${width}px; ${wrapper}">${scene(options)}<div id="after"></div></div></body></html>`,
    );
    return page.evaluate(MEASURE);
  };

  const top: Label = { position: "top-center", placement: "overlap" };
  const tab: Label = { position: "top-center", placement: "outside" };

  // The defaults: a 12px gap, 112px column floor (160px beside an extra), 8px of overlap room and 20px of outside room.
  it("keeps a two-column grid even when its labels sit on the first row, and gives the list its room", async () => {
    const options: Scene = { columns: 2, cards: 4, labels: { 1: top, 2: top } };
    const wide = await layout(options, 400);
    expect(wide).toMatchObject({ rows: [2, 2], rowGaps: [12], columnGap: 12, aligned: true });
    expect(await layout(options, 236)).toMatchObject({ rows: [2, 2], rowGaps: [12] });
    expect(await layout(options, 235)).toMatchObject({ rows: [1, 1, 1, 1], rowGaps: [20, 20, 20], width: 235 });
  });

  it("keeps the room in every state when a card sits above the label", async () => {
    const options: Scene = { columns: 2, cards: 4, labels: { 3: top } };
    expect(await layout(options, 400)).toMatchObject({ rows: [2, 2], rowGaps: [20], columnGap: 12, container: "inline-size" });
    expect(await layout(options, 200)).toMatchObject({ rows: [1, 1, 1, 1], rowGaps: [20, 20, 20] });
  });

  it("gives three tiers with a labelled middle card the room once they stack", async () => {
    const options: Scene = { columns: 3, cards: 3, labels: { 2: top } };
    expect(await layout(options, 600)).toMatchObject({ rows: [3], rowGaps: [], tail: 0 });
    expect(await layout(options, 360)).toMatchObject({ rows: [3] });
    expect(await layout(options, 359)).toMatchObject({ rows: [1, 1, 1], rowGaps: [20, 20], tail: 0 });
    expect(await layout({ ...options, cards: 6, labels: { 2: top, 5: tab } }, 600)).toMatchObject({ rows: [3, 3], rowGaps: [32] });
  });

  it("follows four columns through two columns to a list", async () => {
    const at = async (card: number, width: number) => (await layout({ columns: 4, cards: 8, labels: { [card]: top } }, width)).rowGaps;
    // 484px holds four columns and 236px two.
    expect(await at(2, 484)).toEqual([12]);
    expect(await at(2, 483)).toEqual([12, 12, 12]);
    expect(await at(2, 235)).toEqual(Array(7).fill(20));
    expect(await at(3, 484)).toEqual([12]);
    expect(await at(3, 483)).toEqual([20, 20, 20]);
    expect(await at(3, 235)).toEqual(Array(7).fill(20));
    expect(await at(5, 484)).toEqual([20]);
    expect(await at(5, 300)).toEqual([20, 20, 20]);
    const mixed = async (width: number) => (await layout({ columns: 4, cards: 8, labels: { 2: tab, 3: top } }, width)).rowGaps;
    expect(await mixed(484)).toEqual([12]);
    expect(await mixed(300)).toEqual([20, 20, 20]);
    expect(await mixed(200)).toEqual(Array(7).fill(32));
  });

  it("counts a bottom label only above another card", async () => {
    const under: Label = { position: "bottom-center", placement: "overlap" };
    expect((await layout({ columns: 2, cards: 4, labels: { 3: under } }, 400)).rowGaps).toEqual([12]);
    expect((await layout({ columns: 2, cards: 4, labels: { 3: under } }, 200)).rowGaps).toEqual([20, 20, 20]);
    expect((await layout({ columns: 2, cards: 4, labels: { 1: under } }, 400)).rowGaps).toEqual([20]);
    // Three cards in two columns: nothing sits below card 2.
    expect((await layout({ columns: 2, cards: 3, labels: { 2: under } }, 400)).rowGaps).toEqual([12]);
    expect((await layout({ columns: 2, cards: 3, labels: { 2: { position: "bottom-center", placement: "outside" } } }, 200)).rowGaps).toEqual([32, 32]);
  });

  it("sizes the room by placement and leaves inside and side labels alone", async () => {
    expect((await layout({ columns: 2, cards: 4, labels: { 2: tab } }, 400)).rowGaps).toEqual([12]);
    expect((await layout({ columns: 2, cards: 4, labels: { 2: tab } }, 200)).rowGaps).toEqual([32, 32, 32]);
    expect((await layout({ columns: 2, cards: 4, labels: { 4: tab } }, 400)).rowGaps).toEqual([32]);
    for (const label of [{ position: "top-end", placement: "inside" }, { position: "start-center", placement: "overlap" }] as Label[]) {
      const quiet: Scene = { columns: 2, cards: 4, labels: { 3: label } };
      expect(await layout(quiet, 400)).toMatchObject({ rowGaps: [12], container: "normal" });
      expect((await layout(quiet, 200)).rowGaps).toEqual([12, 12, 12]);
    }
  });

  it("holds for every spacing step and stays out of joined and gapless groups", async () => {
    for (const [spacing, gap] of [["xs", 4], ["sm", 8], ["md", 12], ["lg", 16]] as const) {
      const options: Scene = { columns: 2, cards: 4, spacing, labels: { 2: top } };
      expect(await layout(options, 400)).toMatchObject({ rowGaps: [gap], columnGap: gap });
      expect((await layout(options, 2 * 112 + gap - 1)).rowGaps).toEqual(Array(3).fill(gap + 8));
    }
    for (const options of [{ layout: "joined", columns: 2 }, { layout: "grid", columns: 2, spacing: "none" }] as Partial<Scene>[]) {
      const joined = await layout({ cards: 4, labels: { 2: top, 3: top }, ...options }, 400);
      expect(joined).toMatchObject({ rows: [2, 2], container: "normal" });
      expect(joined.rowGaps[0]).toBeLessThanOrEqual(0);
    }
  });

  it("snaps at the wider floor of cards that hold an extra", async () => {
    const options: Scene = { columns: 2, cards: 4, extra: true, labels: { 2: top } };
    expect(await layout(options, 332)).toMatchObject({ rows: [2, 2], rowGaps: [12] });
    expect(await layout(options, 331)).toMatchObject({ rows: [1, 1, 1, 1], rowGaps: [20, 20, 20] });
  });

  it("keeps a list and a one-column grid on the order rule, without a container", async () => {
    for (const options of [{ layout: "list" }, { layout: "grid", columns: 1 }] as Partial<Scene>[]) {
      expect(await layout({ cards: 3, labels: { 2: top }, ...options }, 400)).toMatchObject({ rowGaps: [20, 20], container: "normal" });
      expect(await layout({ cards: 3, labels: { 1: top }, ...options }, 400)).toMatchObject({ rowGaps: [12, 12], container: "normal" });
    }
    expect((await layout({ columns: 2, cards: 4, labels: { 1: top } }, 400)).container).toBe("normal");
    expect((await layout({ columns: 2, cards: 4, labels: {} }, 400)).container).toBe("normal");
  });

  it("keeps the room under a heading at every width: a first-row label sits right below it", async () => {
    const options: Scene = { columns: 2, cards: 4, heading: true, labels: { 2: top } };
    expect(await layout(options, 400)).toMatchObject({ rowGaps: [12], headingGap: 20 });
    expect(await layout(options, 200)).toMatchObject({ rowGaps: [20, 20, 20], headingGap: 20 });
    expect(await layout({ ...options, labels: { 3: top } }, 400)).toMatchObject({ rowGaps: [20], headingGap: 20 });
    expect(await layout({ ...options, labels: { 1: top } }, 400)).toMatchObject({ rowGaps: [12], headingGap: 12 });
    const four: Scene = { columns: 4, cards: 8, heading: true, labels: { 3: top } };
    expect(await layout(four, 484)).toMatchObject({ rowGaps: [12], headingGap: 20 });
    expect(await layout(four, 483)).toMatchObject({ rowGaps: [20, 20, 20], headingGap: 20 });
    expect(await layout({ ...four, labels: { 2: top } }, 483)).toMatchObject({ rowGaps: [12, 12, 12], headingGap: 20 });
    expect(await layout({ ...four, labels: { 2: top } }, 235)).toMatchObject({ rowGaps: Array(7).fill(20), headingGap: 20 });
  });

  it("adds a heading's 16px for an outside label to that room, in shared-row grids too", async () => {
    for (const column of [false, true]) {
      const options: Scene = { columns: 2, cards: 4, heading: true, column, labels: { 2: tab } };
      expect(await layout(options, 400)).toMatchObject({ rowGaps: [12], headingGap: 48 });
      expect(await layout(options, 200)).toMatchObject({ rowGaps: [32, 32, 32], headingGap: 48 });
      expect(await layout({ ...options, labels: { 3: tab } }, 400)).toMatchObject({ rowGaps: [32], headingGap: 48 });
      expect(await layout({ ...options, labels: { 1: tab } }, 400)).toMatchObject({ rowGaps: [12], headingGap: 28 });
    }
  });

  it("keeps shared-row column cards aligned and the group's end where the last card ends", async () => {
    const options: Scene = { columns: 3, cards: 6, column: true, labels: { 2: top } };
    expect(await layout(options, 600)).toMatchObject({ rows: [3, 3], rowGaps: [12], aligned: true, tail: 0 });
    expect(await layout(options, 300)).toMatchObject({ rows: [1, 1, 1, 1, 1, 1], rowGaps: Array(5).fill(20), tail: 0 });
    expect(await layout({ ...options, labels: { 5: top } }, 600)).toMatchObject({ rows: [3, 3], rowGaps: [20], aligned: true, tail: 0 });
    expect(await layout({ ...options, heading: true }, 600)).toMatchObject({ rowGaps: [12], headingGap: 20, aligned: true });
    expect(await layout({ ...options, heading: true }, 300)).toMatchObject({ rowGaps: Array(5).fill(20), headingGap: 20 });
  });

  it("fills its column as a container wherever the group already stretched", async () => {
    const options: Scene = { columns: 3, cards: 3, labels: { 2: top } };
    for (const wrapper of ["display: grid", "display: flex; flex-direction: column", "display: grid; grid-template-columns: minmax(0, 1fr)"]) {
      expect(await layout(options, 600, wrapper)).toMatchObject({ rows: [3], width: 600, container: "inline-size" });
    }
  });
});
