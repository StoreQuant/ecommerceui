// Every example, readable in any brand: each example and each of its variants renders at 390px in three stress brands
// (a dark chosen fill on a light page, a dark ground, a light brand fill with dark text), each selectable option is
// clicked once, and every visible text is measured against the pixels painted behind it. A text fails under 4.5:1, or
// 3:1 at 24px and up. A pair the brand pins below AA is the brand's own (the compiler reports it) and is not counted.
// Set CONTRAST_REPORT=<file> to write every failure as JSON.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { compileBrandTheme, oklchToSrgb, type BrandConfig } from "@ecommerceui/tokens";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.resolve(KIT, "..", "..");
const WEB = path.join(REPO, "apps/web");
const BRANDS_DIR = path.join(REPO, "packages/tokens/test/fixtures/brands");
const BRANDS = ["stress-calm", "stress-night", "stress-pop"] as const;
const WIDTH = 390;
const HEIGHT = 2400;
const PAGES = 6;

type Rgb = [number, number, number];
interface Failure { example: string; brand: string; state: string; key: string; text: string; fg: string; bg: string; ratio: number; need: number }

const only = process.env.CONTRAST_ONLY?.split(",");
const examples = readdirSync(path.join(KIT, "src/examples"))
  .filter((file) => /^[a-z0-9-]+\.tsx$/.test(file) && (!only || only.some((name) => file.startsWith(name))))
  .map((file) => file.slice(0, -4))
  .sort();

const hex = ([r, g, b]: Rgb) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const toRgb = (color: { l: number; c: number; h: number }): Rgb => oklchToSrgb(color).map((v) => Math.round(v * 255)) as Rgb;

/** The brand's theme for the preview scope, and the colour pairs it pins below AA (reported by the compiler, the brand's call). */
function brandTheme(name: string) {
  const config = JSON.parse(readFileSync(path.join(BRANDS_DIR, `${name}.brand.json`), "utf8")) as BrandConfig;
  const compiled = compileBrandTheme(config, { selector: ".ec-preview-scope" });
  const pinnedLow = compiled.contrastReport.text
    .filter((check) => check.pinned && !check.passed && check.fg in compiled.resolvedOklch && check.bg in compiled.resolvedOklch)
    .map((check) => [toRgb(compiled.resolvedOklch[check.fg as keyof typeof compiled.resolvedOklch]), toRgb(compiled.resolvedOklch[check.bg as keyof typeof compiled.resolvedOklch])] as [Rgb, Rgb]);
  return { css: compiled.css, surface: config.colors.surface, pinnedLow };
}

/** Runs in the page: every visible text box in the preview, its colour, and the contrast against the glyph-free shot. */
const MEASURE = String.raw`async ({ shot }) => {
  const scope = document.querySelector(".ec-preview-scope");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const rgba = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = "rgba(0,0,0,0)"; ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
  const path = (el) => {
    const parts = [];
    for (let cur = el; cur && cur !== scope && parts.length < 5; cur = cur.parentElement) {
      const slot = cur.getAttribute("data-slot");
      parts.unshift(slot ? "[" + slot + "]" : cur.tagName.toLowerCase());
    }
    return parts.join(">");
  };
  const img = await createImageBitmap(await (await fetch(shot)).blob());
  const pix = new OffscreenCanvas(img.width, img.height).getContext("2d", { willReadFrequently: true });
  pix.drawImage(img, 0, 0);
  const data = pix.getImageData(0, 0, img.width, img.height).data;
  const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  const lum = (p) => 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2]);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const byEl = new Map();
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || el.closest("script,style,noscript,svg,[aria-hidden=true],[disabled],[aria-disabled=true],[data-disabled]")) continue;
    range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter((r) => r.width > 2 && r.height > 4);
    if (rects.length) byEl.set(el, [...(byEl.get(el) ?? []), ...rects]);
  }
  const out = [];
  for (const [el, rects] of byEl) {
    const cs = getComputedStyle(el);
    if (cs.visibility !== "visible") continue;
    let hidden = false;
    let opacity = 1;
    // The box an ancestor that clips its overflow (a scroller, a carousel row) leaves visible.
    let clip = { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity };
    for (let a = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      opacity *= Number(s.opacity);
      if (a === scope) break;
      const r = a.getBoundingClientRect();
      if ((s.clip !== "auto" && s.position === "absolute") || (r.width <= 1 && r.height <= 1) || s.clipPath === "inset(50%)") { hidden = true; break; }
      if (a !== el && (s.overflowX !== "visible" || s.overflowY !== "visible")) {
        clip = { left: Math.max(clip.left, r.left), top: Math.max(clip.top, r.top), right: Math.min(clip.right, r.right), bottom: Math.min(clip.bottom, r.bottom) };
      }
    }
    if (hidden || opacity < 0.05) continue;
    const fg = rgba(cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color ? cs.webkitTextFillColor : cs.color);
    const alpha = (fg[3] / 255) * opacity;
    if (alpha < 0.05) continue;
    for (const r of rects) {
      const x0 = Math.max(0, r.left, clip.left), y0 = Math.max(0, r.top, clip.top), x1 = Math.min(innerWidth, r.right, clip.right), y1 = Math.min(innerHeight, r.bottom, clip.bottom);
      if (x1 - x0 < 2 || y1 - y0 < 4) continue;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const top = document.elementFromPoint(cx, cy);
      if (!top || !(top === el || el.contains(top) || top.contains(el))) continue;
      // Over a picture: the placeholder stands for a photo, so its pixels say nothing.
      if (document.elementsFromPoint(cx, cy).some((e) => e.matches("img, picture, video, canvas"))) break;
      const samples = [];
      const step = Math.max(1, Math.floor(Math.sqrt(((x1 - x0) * (y1 - y0)) / 400)));
      for (let y = Math.floor(y0) + 1; y < Math.ceil(y1) - 1; y += step) {
        for (let x = Math.floor(x0) + 1; x < Math.ceil(x1) - 1; x += step) {
          const i = (y * img.width + x) * 4;
          const px = [data[i], data[i + 1], data[i + 2]];
          const f = [0, 1, 2].map((k) => px[k] + (fg[k] - px[k]) * alpha);
          samples.push({ c: ratio(f, px), px, f });
        }
      }
      if (!samples.length) break;
      samples.sort((p, q) => p.c - q.c);
      const s = samples[Math.floor(samples.length * 0.2)];
      out.push({ key: path(el), text: el.textContent.trim().slice(0, 40), ratio: Math.round(s.c * 100) / 100, need: parseFloat(cs.fontSize) >= 24 ? 3 : 4.5, fg: s.f.map(Math.round), bg: s.px });
      break;
    }
  }
  return out;
}`;

const HIDE_TEXT = "*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important;text-decoration-color:transparent!important}";
const OPTIONS = "[role=radio], [role=tab], label:has(input[type=radio]), [role=checkbox][data-slot], [role=option]";

describe("every example is readable in three stress brands", () => {
  let browser: any;
  let server: http.Server;
  let base = "";
  let outDir = "";

  beforeAll(async () => {
    outDir = mkdtempSync(path.join(os.tmpdir(), "ec-contrast-"));
    const build = spawnSync(path.join(WEB, "node_modules/.bin/vite"), ["build", "--outDir", outDir, "--emptyOutDir", "--logLevel", "error"], { cwd: WEB, encoding: "utf8" });
    if (build.status !== 0) throw new Error(`gallery build failed:\n${build.stderr}`);
    server = http.createServer((req, res) => {
      const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
      let file = path.join(outDir, pathname);
      if (!file.startsWith(outDir) || !existsSync(file) || statSync(file).isDirectory()) file = path.join(outDir, "index.html");
      const type = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".html": "text/html", ".woff2": "font/woff2" }[path.extname(file)];
      res.writeHead(200, type ? { "content-type": type } : {});
      createReadStream(file).pipe(res);
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
    const { chromium } = await import("playwright");
    browser = await chromium.launch({ channel: "chrome" });
  }, 120_000);

  afterAll(async () => {
    if (browser) await browser.close();
    server?.close();
    if (outDir) rmSync(outDir, { recursive: true, force: true });
  });

  it("finds no text under AA, before or after any option is chosen", async () => {
    const themes = Object.fromEntries(BRANDS.map((name) => [name, brandTheme(name)]));
    const jobs: { example: string; variant: number | null; brand: (typeof BRANDS)[number] }[] = [];
    for (const example of examples) {
      const module = (await import(`../src/examples/${example}.tsx`)) as { previews?: unknown[] };
      const variants = module.previews?.length ? module.previews.map((_, index) => index) : [null];
      for (const variant of variants) for (const brand of BRANDS) jobs.push({ example, variant, brand });
    }
    const failures: Failure[] = [];
    const seen = new Set<string>();
    const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await context.clock.setFixedTime(new Date("2026-12-10T12:00:00Z"));

    const scan = async (page: any, job: (typeof jobs)[number], state: string) => {
      const style = await page.addStyleTag({ content: HIDE_TEXT });
      const png: Buffer = await page.screenshot({ animations: "disabled" });
      await style.evaluate((node: Element) => node.remove());
      const boxes: { key: string; text: string; ratio: number; need: number; fg: Rgb; bg: Rgb }[] = await page.evaluate(
        `(${MEASURE})(${JSON.stringify({ shot: `data:image/png;base64,${png.toString("base64")}` })})`,
      );
      const near = (a: Rgb, b: Rgb) => a.every((v, k) => Math.abs(v - b[k]!) <= 3);
      for (const box of boxes) {
        if (box.ratio >= box.need) continue;
        if (themes[job.brand]!.pinnedLow.some(([fg, bg]) => near(fg, box.fg) && near(bg, box.bg))) continue;
        const example = job.variant === null ? job.example : `${job.example}#${job.variant}`;
        const id = `${example}|${job.brand}|${box.key}|${hex(box.fg)}|${hex(box.bg)}`;
        if (seen.has(id)) continue;
        seen.add(id);
        failures.push({ example, brand: job.brand, state, key: box.key, text: box.text, fg: hex(box.fg), bg: hex(box.bg), ratio: box.ratio, need: box.need });
      }
    };

    const run = async (job: (typeof jobs)[number]) => {
      const page = await context.newPage();
      try {
        const variant = job.variant === null ? "" : `&variant=${job.variant}`;
        await page.goto(`${base}/?embed=1&layer=examples&slug=${job.example}&preset=clinical${variant}`, { waitUntil: "load" });
        await page.waitForSelector(".ec-preview-scope [data-slot]", { timeout: 15_000 });
        const theme = themes[job.brand]!;
        await page.evaluate(({ css, surface }: { css: string; surface: string }) => {
          window.postMessage({ type: "ec-brand-css", css }, window.location.origin);
          document.body.style.background = surface;
        }, theme);
        await page.waitForFunction((css: string) => document.getElementById("ec-active-theme")?.textContent === css, theme.css);
        await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
        await page.evaluate(() => document.fonts.ready);
        await scan(page, job, "initial");
        const count: number = await page.evaluate((selector: string) => {
          const options = [...document.querySelectorAll(`.ec-preview-scope :is(${selector})`)].filter(
            (el) => !el.closest("[disabled],[aria-disabled=true],[data-disabled]") && !(el.tagName === "LABEL" && el.querySelector("[role=radio]")),
          );
          options.forEach((el, index) => el.setAttribute("data-contrast-option", String(index)));
          return options.length;
        }, OPTIONS);
        for (let index = 0; index < count; index++) {
          const option = page.locator(`[data-contrast-option="${index}"]`).first();
          if (!(await option.isVisible().catch(() => false))) continue;
          await option.click({ timeout: 2000, force: true }).catch(() => {});
          await page.waitForTimeout(30);
          await scan(page, job, `after option ${index}`);
        }
      } finally {
        await page.close();
      }
    };

    const queue = [...jobs];
    await Promise.all(
      Array.from({ length: PAGES }, async () => {
        for (let job = queue.shift(); job; job = queue.shift()) await run(job);
      }),
    );
    await context.close();
    if (process.env.CONTRAST_REPORT) writeFileSync(process.env.CONTRAST_REPORT, JSON.stringify(failures, null, 2));
    const lines = failures.map((f) => `${f.example} | ${f.brand} | ${f.state} | ${f.key} | "${f.text}" | ${f.fg} on ${f.bg} = ${f.ratio}:1 (needs ${f.need})`);
    expect(lines, `${failures.length} text(s) under AA`).toEqual([]);
  }, 1_800_000);
});
