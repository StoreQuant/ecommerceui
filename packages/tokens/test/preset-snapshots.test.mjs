// Freezes each preset's compiled theme so brand-system changes provably leave the 6 presets byte-identical.
// After an intended preset change, refresh with: UPDATE_SNAPSHOTS=1 pnpm --filter @ecommerceui/tokens test
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { PRESET_IDS, PRESETS, compileBrandTheme, generateTailwindThemeCss } from "../dist/index.js";

const snapshotDir = join(dirname(fileURLToPath(import.meta.url)), "snapshots");
const update = process.env.UPDATE_SNAPSHOTS === "1";

function matchSnapshot(file, actual) {
  const path = join(snapshotDir, file);
  if (update) {
    mkdirSync(snapshotDir, { recursive: true });
    writeFileSync(path, actual);
    return;
  }
  assert.equal(actual, readFileSync(path, "utf8"), `${file} changed; refresh it only if the preset change is intended`);
}

describe("Preset snapshots", () => {
  for (const id of PRESET_IDS) {
    it(`preset "${id}" compiles to its frozen theme CSS`, () => {
      matchSnapshot(`${id}.css`, compileBrandTheme(PRESETS[id]).css);
    });
  }
  it("the Tailwind bridge is frozen", () => {
    matchSnapshot("tailwind-theme.css", generateTailwindThemeCss());
  });
});
