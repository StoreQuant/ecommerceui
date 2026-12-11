// Kit wave 9: the OfferCard padding ramp and true splits, the always-content sticky bar on wide bars, the corner
// padding token, carousel progress colours, the chosen ink stopping at an own surface, the savings ink on no fill,
// the rule and leading readers, the TextField primitive, the tabs resting colours, and thumbnails per width.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Carousel,
  CarouselThumb,
  CarouselThumbs,
  ItemGroup,
  SelectorCard,
  SelectorCardExtra,
  SelectorGroup,
  TextField,
  TextFieldAction,
  TextFieldControl,
  TextFieldIcon,
  TextFieldInput,
  TextFieldLabel,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const html = (node: ReturnType<typeof h>) => renderToStaticMarkup(node);

describe("bug 1: OfferCard padding eases down instead of dropping at the breakpoint", () => {
  const sheet = css("widgets/offer-card.css");
  it("ramps from the roomy padding to 16px over the last sixth before 6cqi, never a cliff", () => {
    expect(sheet).toContain(
      "--_oc-pad: clamp(var(--cui-space-4), calc(var(--cui-offer-card-padding) - (var(--cui-offer-card-padding) - 6cqi) * 4), var(--cui-offer-card-padding));",
    );
  });
});

describe("bug 2: split ratios are true ratios", () => {
  const sheet = css("widgets/offer-card.css");
  it("gives the shot 40% at 3:2 and 4/9 at 5:4 whatever the copy holds", () => {
    expect(sheet).toMatch(/&\[data-split="3:2"\] \[data-slot="offer-card-media"\] \{\s*flex-grow: 0;\s*flex-basis: max\(var\(--_oc-basis\), 40%\);/);
    expect(sheet).toMatch(/&\[data-split="5:4"\] \[data-slot="offer-card-media"\] \{\s*flex-grow: 0;\s*flex-basis: max\(var\(--_oc-basis\), 400% \/ 9\);/);
    expect(sheet).not.toMatch(/data-split="(5:4|3:2)"\] \[data-slot="offer-card-content"\]/);
  });
});

describe("bug 3 and 4: StickyBuyBar content=always and the corner padding", () => {
  const sheet = css("widgets/sticky-buy-bar.css");
  it("always only stops the product line leaving; the button keeps the action width only below the narrow width", () => {
    expect(sheet).toContain("--_sbb-hide-below: 0px;");
    expect(sheet).toContain(
      // Wave 10 bug 4: below the narrow width the floor is the button column's least width, not 0.
      "min-inline-size: clamp(min(var(--cui-sticky-buy-bar-action-min-width), 100cqi - var(--cui-space-8)), (100cqi - var(--cui-sticky-buy-bar-narrow-below)) * 999, var(--cui-sticky-buy-bar-action-width));",
    );
    expect(sheet).not.toMatch(/data-content="always"\][^{]*\{[^}]*--cui-sticky-buy-bar-narrow-below:/);
  });
  it("pads the corner pill from a token whose default is the old 6px", () => {
    expect(sheet).toContain("padding: var(--cui-sticky-buy-bar-corner-padding);");
    expect(css("styles/tokens.css")).toContain("--cui-sticky-buy-bar-corner-padding: var(--cui-space-1-5);");
  });
});

describe("bug 6: carousel progress colours", () => {
  it("reads the fill and track tokens with today's colours as fallbacks", () => {
    const sheet = css("primitives/carousel.css");
    expect(sheet).toContain("background: var(--cui-carousel-progress-track, var(--ec-border));");
    expect(sheet).toContain("background: var(--cui-carousel-progress-fill, var(--ec-ink));");
  });
});

describe("bug 7: the chosen ink stops at a surface of its own", () => {
  it("SelectorCardExtra surface marks the extra; unset it renders as before", () => {
    const card = (surface?: boolean) =>
      html(h(SelectorGroup, { "aria-label": "Plan", defaultValue: "a" }, h(SelectorCard, { value: "a" }, h(SelectorCardExtra, { surface }, "x"))));
    expect(card(true)).toContain('data-surface="own"');
    expect(card()).not.toContain("data-surface");
    expect(css("selectors/selector.css")).toMatch(/\[data-slot="selector-card-extra"\]\[data-surface="own"\] \{\s*--_on-fill: initial;\s*color: var\(--ec-ink\);/);
  });
  it("tile gifts in a solid list reset the chosen ink like list and card gifts", () => {
    expect(css("widgets/gift.css")).toMatch(
      /& \[data-slot="gift"\]:is\(\[data-variant="list"\], \[data-variant="card"\]\),\s*& \[data-slot="gift"\]\[data-variant="tile"\] \[data-slot="gift-media"\] \{\s*--_on-fill: initial;/,
    );
  });
});

describe("bug 8: savings text on no fill reads --ec-savings-ink", () => {
  it("OfferCardDiscount, GiftBadge plain and Price sale text read it before --ec-savings-fg", () => {
    expect(css("widgets/offer-card.css")).toContain("color: var(--ec-savings-ink, var(--ec-savings-fg));");
    expect(css("widgets/gift.css")).toContain("color: var(--_on-fill, var(--ec-savings-ink, var(--ec-savings-fg)));");
    const price = css("primitives/price.css");
    expect(price.split("var(--_on-fill, var(--ec-savings-ink, var(--ec-savings-fg)))").length - 1).toBe(2);
  });
});

describe("divider rule and heading leadings", () => {
  it("Accordion, ItemGroup dividers, volume table rows and compare tables read --ec-rule, else --ec-border", () => {
    expect(css("primitives/accordion.css")).toContain("solid var(--ec-rule, var(--ec-border));");
    expect(css("primitives/item.css")).toContain("solid var(--ec-rule, var(--ec-border));");
    expect(css("selectors/volume-table.css")).toContain("dashed var(--ec-rule, var(--ec-border));");
    expect(css("styles/ec-roles.css")).toContain("var(--ec-rule, var(--ec-border))");
  });
  it("ItemGroup divided marks a list only", () => {
    expect(html(h(ItemGroup, { divided: true }))).toContain("data-divided");
    expect(html(h(ItemGroup, { divided: true, layout: "grid" }))).not.toContain("data-divided");
    expect(html(h(ItemGroup, {}))).not.toContain("data-divided");
  });
  it("each heading step reads its own leading, else the display leading", () => {
    const roles = css("styles/ec-roles.css");
    for (const step of ["hero", "h1", "h2", "h3"]) expect(roles).toContain(`line-height: var(--ec-leading-${step}, var(--ec-leading-display));`);
  });
  it("the xl button reads the CTA size, else the body size", () => {
    expect(css("primitives/button.css")).toContain("font-size: var(--cui-button-font-size, var(--ec-text-cta, var(--ec-text-body)));");
  });
});

describe("TextField", () => {
  const field = html(
    h(
      TextField,
      { name: "email" },
      h(TextFieldLabel, { hidden: true }, "Email"),
      h(TextFieldControl, null, h(TextFieldIcon, null, "@"), h(TextFieldInput, { type: "email" }), h(TextFieldAction, { "aria-label": "Join" }, ">")),
    ),
  );
  it("renders a labelled input with an icon hidden from screen readers and a submit action", () => {
    expect(field).toContain('data-slot="text-field"');
    expect(field).toMatch(/<label[^>]*data-slot="text-field-label"[^>]*data-hidden=""/);
    expect(field).toMatch(/<input[^>]*type="email"/);
    expect(field).toMatch(/data-slot="text-field-icon"[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-slot="text-field-icon"/);
    expect(field).toMatch(/<button[^>]*data-variant="solid"[^>]*type="submit"/);
  });
  it("takes the on-dark scope at tone=inverse", () => {
    const dark = html(h(TextField, { tone: "inverse" }));
    expect(dark).toContain('data-tone="inverse"');
    expect(dark).toContain("--ec-ink:var(--ec-on-dark)");
  });
  it("keeps 16px input type and a 44px hit area on the action", () => {
    const sheet = css("primitives/text-field.css");
    expect(sheet).toContain("max(16px, var(--ec-text-sm))");
    expect(sheet).toContain("inset-block: min(0px, calc((100% - 44px) / 2));");
  });
});

describe("tabs resting colours and trigger type", () => {
  const sheet = css("primitives/tabs.css");
  it("reads each token with today's value as the fallback", () => {
    expect(sheet).toContain("background: var(--cui-tabs-chip-bg, var(--ec-bg));");
    expect(sheet).toContain("color: var(--cui-tabs-chip-fg, var(--ec-ink-muted));");
    expect(sheet).toContain("background: var(--cui-tabs-underline-bg, transparent);");
    expect(sheet).toContain("color: var(--cui-tabs-underline-chosen-fg, var(--ec-ink));");
    expect(sheet).toContain("min-block-size: var(--cui-tabs-trigger-height, auto);");
  });
});

describe("thumbnails per width and the slides basis", () => {
  it("writes one count per width, and marks a viewport basis without a grid", () => {
    const rail = html(h(Carousel, { "aria-label": "x", slidesBasis: "viewport" }, h(CarouselThumbs, { perView: { base: 4.5, md: 7 } }, h(CarouselThumb, { index: 0 }))));
    expect(rail).toContain("--cui-carousel-thumbs:4.5");
    expect(rail).toContain("--cui-carousel-thumbs-md:7");
    expect(rail).toContain('data-slides-basis="viewport"');
    expect(rail).not.toContain("data-grid-basis");
    expect(html(h(Carousel, { "aria-label": "x" }))).not.toContain("data-slides-basis");
  });
  it("rounds thumbnails from their own token, else the image radius", () => {
    expect(css("primitives/carousel.css")).toContain("border-radius: var(--cui-carousel-thumb-radius, var(--cui-radius-image));");
  });
});
