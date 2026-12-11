import { describe, expect, it } from "vitest";
import {
  CALC_HACK_EXEMPT_FILES,
  checkModernCssSource,
  loadAllowedPublicCuiTokens,
  loadTokenApiSpec,
  runModernCssGuard,
} from "../../../scripts/lint-modern-css.mjs";

const GOOD_SAMPLE = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;

@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      color: var(--ec-ink);
      border-width: var(--cui-badge-border-width);
      corner-shape: var(--cui-corner-shape);

      &[data-variant="primary"] {
        background: var(--ec-cta-bg);

        &:hover {
          background: var(--ec-cta-hover);
        }
      }
    }
  }
}
`;

const GOOD_BASE_SAMPLE = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;

@layer components.ec-base {
  .cui-root {
    color: var(--ec-ink);

    &[data-motion="off"] {
      *,
      *::before,
      *::after {
        transition-duration: 0.01ms !important;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cui-root {
      *,
      *::before,
      *::after {
        transition-duration: 0.01ms !important;
      }
    }
  }
}
`;

describe("Modern-CSS Contract Guard (all 9 checks)", () => {
  const tokenApiSpec = loadTokenApiSpec();
  const allowedPublicCui = loadAllowedPublicCuiTokens();

  it("passes on valid component and base samples (including public component tokens & --cui-corner-shape)", () => {
    expect(checkModernCssSource("primitives/sample.css", GOOD_SAMPLE, { allowedPublicCuiTokens: allowedPublicCui })).toEqual([]);
    expect(checkModernCssSource("primitives/base.css", GOOD_BASE_SAMPLE, { allowedPublicCuiTokens: allowedPublicCui })).toEqual([]);
  });

  it("1. fails when the two-line layer preamble is missing or wrong", () => {
    const bad = `@layer components.ec { .cui-root { [data-slot="sample"] { color: var(--ec-ink); } } }\n`;
    const issues = checkModernCssSource("primitives/sample.css", bad, { allowedPublicCuiTokens: allowedPublicCui });
    expect(issues.some((i) => i.rule === "layer-preamble")).toBe(true);
  });

  it("2. fails when any style rule sits outside @layer components.ec (or components.ec-base for base.css)", () => {
    const unlayered = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
.cui-root [data-slot="sample"] { color: var(--ec-ink); }
@layer components.ec { .cui-root { [data-slot="sample"] { background: var(--ec-bg); } } }
`;
    const wrongLayerForBase = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec { .cui-root { color: var(--ec-ink); } }
`;
    expect(
      checkModernCssSource("primitives/sample.css", unlayered, { allowedPublicCuiTokens: allowedPublicCui }).some(
        (i) => i.rule === "layer-scope",
      ),
    ).toBe(true);
    expect(
      checkModernCssSource("primitives/base.css", wrongLayerForBase, { allowedPublicCuiTokens: allowedPublicCui }).some(
        (i) => i.rule === "layer-scope",
      ),
    ).toBe(true);
  });

  it("3. fails on disallowed !important outside reduced-motion exceptions", () => {
    const bad = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      color: var(--ec-ink) !important;
    }
  }
}
`;
    const issues = checkModernCssSource("primitives/sample.css", bad, { allowedPublicCuiTokens: allowedPublicCui });
    expect(issues.some((i) => i.rule === "no-important")).toBe(true);
  });

  it("4. fails when selector nesting depth exceeds 4 (.cui-root + 3 levels)", () => {
    const tooDeep = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      &[data-variant="primary"] {
        &[data-size="lg"] {
          &:hover {
            color: var(--ec-ink);
          }
        }
      }
    }
  }
}
`;
    const issues = checkModernCssSource("primitives/sample.css", tooDeep, { allowedPublicCuiTokens: allowedPublicCui });
    expect(issues.some((i) => i.rule === "nesting-depth")).toBe(true);
  });

  it("5. fails on bridged --cui-* reads while permitting unbridged documented core and *.tokens.ts tokens", () => {
    const bad = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      background: var(--cui-primary);
    }
  }
}
`;
    const goodUnbridged = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      min-block-size: var(--cui-button-height);
      padding-inline: var(--cui-button-padding-x);
      font-weight: var(--cui-weight-semibold);
      gap: var(--cui-space-2);
    }
  }
}
`;
    const issues = checkModernCssSource("primitives/sample.css", bad, {
      tokenApiSpec,
      allowedPublicCuiTokens: allowedPublicCui,
    });
    expect(issues.some((i) => i.rule === "no-core-cui")).toBe(true);
    expect(
      checkModernCssSource("primitives/sample.css", goodUnbridged, {
        tokenApiSpec,
        allowedPublicCuiTokens: allowedPublicCui,
      }),
    ).toEqual([]);
  });

  it("6. fails on raw hex, rgb, or hsl color literals", () => {
    const badHex = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec { .cui-root { [data-slot="sample"] { color: #ff0000; } } }
`;
    const badRgb = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec { .cui-root { [data-slot="sample"] { color: rgb(255 0 0); } } }
`;
    expect(
      checkModernCssSource("primitives/sample.css", badHex, { allowedPublicCuiTokens: allowedPublicCui }).some(
        (i) => i.rule === "no-raw-color",
      ),
    ).toBe(true);
    expect(
      checkModernCssSource("primitives/sample.css", badRgb, { allowedPublicCuiTokens: allowedPublicCui }).some(
        (i) => i.rule === "no-raw-color",
      ),
    ).toBe(true);
  });

  it("7. fails on * 999+ multipliers inside calc()/clamp()/min()/max() in unlisted files and allows named exceptions", () => {
    const wrap = (decl: string) => `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      ${decl}
    }
  }
}
`;
    const failingFixtures = [
      "--_switch: calc((420px - 100cqi) * 999);",
      "--_switch: calc((420px - 100cqi)*999);",
      "--_switch: calc((420px - 100cqi) * 9999);",
      "--_switch: calc((420px - 100cqi) * 99999);",
      "inline-size: clamp(0px, (100cqi - 420px) * 999, 100%);",
      "inline-size: min(100%, (420px - 100cqi) * 1000);",
      "inline-size: max(0px, (420px - 100cqi) * 9999);",
      "--_switch: calc(999 * (420px - 100cqi));",
    ];
    for (const decl of failingFixtures) {
      expect(
        checkModernCssSource("primitives/button.css", wrap(decl), { allowedPublicCuiTokens: allowedPublicCui }).some(
          (i) => i.rule === "no-calc-999",
        ),
      ).toBe(true);
    }

    const safeFixtures = [
      "perspective: calc(var(--ec-space-unit) * 400);",
      "--_safe: calc(var(--ec-space-unit) * 998);",
      "inline-size: calc(1000px * 2);",
      "z-index: 9999;",
    ];
    for (const decl of safeFixtures) {
      expect(
        checkModernCssSource("primitives/button.css", wrap(decl), { allowedPublicCuiTokens: allowedPublicCui }).some(
          (i) => i.rule === "no-calc-999",
        ),
      ).toBe(false);
    }

    const expectedExempt = [
      "primitives/price-breakdown.css",
      "primitives/variant-swatch.css",
      "primitives/free-shipping-progress.css",
      "primitives/item.css",
      "selectors/selector.css",
      "widgets/gift.css",
      "widgets/offer-card.css",
      "widgets/sticky-buy-bar.css",
    ];
    expect([...CALC_HACK_EXEMPT_FILES.keys()]).toEqual(expectedExempt);
    for (const relPath of expectedExempt) {
      expect(CALC_HACK_EXEMPT_FILES.get(relPath)?.trim().length).toBeGreaterThan(0);
      expect(
        checkModernCssSource(relPath, wrap("--_switch: clamp(0px, (420px - 100cqi) * 999, 100%);"), {
          allowedPublicCuiTokens: allowedPublicCui,
        }).some((i) => i.rule === "no-calc-999"),
      ).toBe(false);
    }
  });

  it("8. fails when comments are >= 5% of file bytes", () => {
    const noisy = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
/* This is a long prose essay comment that deliberately exceeds five percent of the file bytes. */
@layer components.ec { .cui-root { [data-slot="sample"] { color: var(--ec-ink); } } }
`;
    const issues = checkModernCssSource("primitives/sample.css", noisy, { allowedPublicCuiTokens: allowedPublicCui });
    expect(issues.some((i) => i.rule === "comment-budget")).toBe(true);
  });

  it("9. fails when a converted file drops any documented token read at base commit (Rule 1 or Rule 2)", () => {
    const baseCss = `.cui-root [data-slot="sample"] {
  background: var(--cui-primary);
  min-block-size: var(--cui-button-height);
  padding-inline: var(--cui-button-padding-x);
  gap: var(--cui-space-2);
}
`;
    const droppedRule2 = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      background: var(--ec-cta-bg);
      min-block-size: 48px;
      padding-inline: calc(var(--ec-space-unit) * 5);
      gap: var(--ec-space-sm);
    }
  }
}
`;
    const droppedRule1 = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      background: currentColor;
      min-block-size: var(--cui-button-height);
      padding-inline: var(--cui-button-padding-x);
      gap: var(--cui-space-2);
    }
  }
}
`;
    const preserved = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;
@layer components.ec {
  .cui-root {
    [data-slot="sample"] {
      background: var(--ec-cta-bg);
      min-block-size: var(--cui-button-height);
      padding-inline: var(--cui-button-padding-x);
      gap: var(--cui-space-2);
    }
  }
}
`;
    const r2Issues = checkModernCssSource("primitives/sample.css", droppedRule2, { tokenApiSpec, baseCss });
    expect(r2Issues.filter((i) => i.rule === "dropped-token").map((i) => i.message)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("--cui-button-height"),
        expect.stringContaining("--cui-button-padding-x"),
        expect.stringContaining("--cui-space-2"),
      ]),
    );
    const r1Issues = checkModernCssSource("primitives/sample.css", droppedRule1, { tokenApiSpec, baseCss });
    expect(r1Issues.some((i) => i.rule === "dropped-token" && i.message.includes("--cui-primary"))).toBe(true);
    expect(checkModernCssSource("primitives/sample.css", preserved, { tokenApiSpec, baseCss })).toEqual([]);
  });

  it("rejects unconverted layer-wrapped stylesheets (no wrapped-only escape hatch)", () => {
    const wrappedOnly = `@layer theme, base, components, utilities;
@layer components.ec-base, components.ec;

@layer components.ec {
  .cui-root [data-slot="sample"] { color: var(--cui-foreground); }
}
`;
    const issues = checkModernCssSource("selectors/sample.css", wrappedOnly, {
      tokenApiSpec,
      allowedPublicCuiTokens: allowedPublicCui,
    });
    expect(issues.some((i) => i.rule === "no-core-cui")).toBe(true);
  });

  it("passes across all 45 kit stylesheets with full rules (zero wrapped-only files)", () => {
    const { checked, issues } = runModernCssGuard();
    expect(checked).toBe(45);
    expect(issues).toEqual([]);
  });
});
