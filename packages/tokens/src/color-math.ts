/**
 * Pure, zero-dependency perceptual color math:
 * - Parsers for #hex, rgb()/rgba(), hsl()/hsla(), oklch(), oklab()
 * - Exact sRGB <-> linear sRGB <-> OKLab <-> OKLCH conversions (Björn Ottosson)
 * - sRGB gamut clamping preserving L and H
 * - OKLab perceptual mixing (mirrors CSS `color-mix(in oklab, ...)`)
 * - WCAG 2.1 relative luminance & contrast ratio calculator
 */

export interface Oklab {
  l: number; // 0..1
  a: number;
  b: number;
}

export interface Oklch {
  l: number; // 0..1
  c: number; // >= 0
  h: number; // 0..360
}

export type Rgb01 = readonly [number, number, number];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function normalizeHue(h: number): number {
  const mod = h % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function srgbChannelToLinear(v: number): number {
  const c = clamp01(v);
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function linearToSrgbChannel(v: number): number {
  const c = clamp01(v);
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}

export function srgbToLinear([r, g, b]: Rgb01): Rgb01 {
  return [srgbChannelToLinear(r), srgbChannelToLinear(g), srgbChannelToLinear(b)];
}

export function linearToSrgb([r, g, b]: Rgb01): Rgb01 {
  return [linearToSrgbChannel(r), linearToSrgbChannel(g), linearToSrgbChannel(b)];
}

export function linearSrgbToOklab([r, g, b]: Rgb01): Oklab {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  return {
    l: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}

export function oklabToLinearSrgb({ l, a, b }: Oklab): [number, number, number] {
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const lv = l_ * l_ * l_;
  const mv = m_ * m_ * m_;
  const sv = s_ * s_ * s_;

  return [
    +4.0767416621 * lv - 3.3077115913 * mv + 0.2309699292 * sv,
    -1.2684380046 * lv + 2.6097574011 * mv - 0.3413193965 * sv,
    -0.0041960863 * lv - 0.7034186147 * mv + 1.707614701 * sv,
  ];
}

export function oklabToOklch({ l, a, b }: Oklab): Oklch {
  const c = Math.hypot(a, b);
  if (c < 1e-5) {
    return { l: clamp01(l), c: 0, h: 0 };
  }
  const h = normalizeHue((Math.atan2(b, a) * 180) / Math.PI);
  return { l: clamp01(l), c, h };
}

export function oklchToOklab({ l, c, h }: Oklch): Oklab {
  const rad = (h * Math.PI) / 180;
  return {
    l,
    a: c * Math.cos(rad),
    b: c * Math.sin(rad),
  };
}

export function srgbToOklch(rgb: Rgb01): Oklch {
  return oklabToOklch(linearSrgbToOklab(srgbToLinear(rgb)));
}

export function isInSrgbGamut(color: Oklch, eps = 1e-5): boolean {
  const [r, g, b] = oklabToLinearSrgb(oklchToOklab(color));
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}

/**
 * Clamp OKLCH chroma into the sRGB gamut while preserving lightness L and hue H.
 */
export function clampSrgbGamut(color: Oklch): Oklch {
  const l = clamp01(color.l);
  const c = Math.max(0, color.c);
  const h = c < 1e-5 ? 0 : normalizeHue(color.h);

  if (l <= 0.0001) return { l: 0, c: 0, h: 0 };
  if (l >= 0.9999) return { l: 1, c: 0, h: 0 };
  if (c < 1e-5) return { l, c: 0, h: 0 };

  const direct: Oklch = { l, c, h };
  if (isInSrgbGamut(direct)) return direct;

  let lo = 0;
  let hi = c;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    if (isInSrgbGamut({ l, c: mid, h }, 1e-6)) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return { l, c: lo, h };
}

export function oklchToSrgb(color: Oklch): Rgb01 {
  const clamped = clampSrgbGamut(color);
  const lin = oklabToLinearSrgb(oklchToOklab(clamped));
  return linearToSrgb([clamp01(lin[0]), clamp01(lin[1]), clamp01(lin[2])]);
}

export function srgbToHex([r, g, b]: Rgb01): string {
  const byte = (v: number) =>
    Math.round(clamp01(v) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${byte(r)}${byte(g)}${byte(b)}`;
}

export function oklchToHex(color: Oklch): string {
  return srgbToHex(oklchToSrgb(color));
}

/**
 * Perceptual OKLab mix matching CSS `color-mix(in oklab, a <weightA*100>%, b)`.
 */
export function mixOklab(a: Oklch, b: Oklch, weightA: number): Oklch {
  const w = clamp01(weightA);
  const labA = oklchToOklab(a);
  const labB = oklchToOklab(b);
  const mixed: Oklab = {
    l: labA.l * w + labB.l * (1 - w),
    a: labA.a * w + labB.a * (1 - w),
    b: labA.b * w + labB.b * (1 - w),
  };
  return clampSrgbGamut(oklabToOklch(mixed));
}

/**
 * Shift lightness in OKLab (matches CSS `oklab(from <color> calc(l + delta) a b)`).
 */
export function shiftLightnessOklab(color: Oklch, deltaL: number): Oklch {
  const lab = oklchToOklab(color);
  return clampSrgbGamut(oklabToOklch({ l: clamp01(lab.l + deltaL), a: lab.a, b: lab.b }));
}

/**
 * WCAG 2.1 relative luminance from sRGB [0..1].
 */
export function relativeLuminance([r, g, b]: Rgb01): number {
  const lr = srgbChannelToLinear(r);
  const lg = srgbChannelToLinear(g);
  const lb = srgbChannelToLinear(b);
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/**
 * WCAG 2.1 contrast ratio (1..21) between two sRGB [0..1] colors.
 */
export function wcagContrast(a: Rgb01, b: Rgb01): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function oklchContrast(a: Oklch, b: Oklch): number {
  return wcagContrast(oklchToSrgb(a), oklchToSrgb(b));
}

/**
 * Format OKLCH as clean Baseline Widely Available CSS `oklch(L% C H)`.
 */
export function formatOklch(color: Oklch): string {
  const safe = clampSrgbGamut(color);
  const lPct = Number((safe.l * 100).toFixed(2));
  const c = safe.c < 0.0005 ? 0 : Number(safe.c.toFixed(4));
  const h = c === 0 ? 0 : Number(normalizeHue(safe.h).toFixed(1));
  return `oklch(${lPct}% ${c} ${h})`;
}

/**
 * A colour a brand pinned, written finely enough to paint within 1/255 per sRGB channel of the input.
 * `formatOklch` rounds further, which can move a saturated colour by 3/255.
 */
export function formatOklchExact(color: Oklch): string {
  const safe = clampSrgbGamut(color);
  const lPct = Number((safe.l * 100).toFixed(4));
  const c = safe.c < 0.0000005 ? 0 : Number(safe.c.toFixed(6));
  const h = c === 0 ? 0 : Number(normalizeHue(safe.h).toFixed(4));
  return `oklch(${lPct}% ${c} ${h})`;
}

function parseAngle(raw: string): number {
  const s = raw.trim().toLowerCase();
  if (s === "none") return 0;
  if (s.endsWith("deg")) return Number.parseFloat(s.slice(0, -3));
  if (s.endsWith("rad")) return (Number.parseFloat(s.slice(0, -3)) * 180) / Math.PI;
  if (s.endsWith("grad")) return Number.parseFloat(s.slice(0, -4)) * 0.9;
  if (s.endsWith("turn")) return Number.parseFloat(s.slice(0, -4)) * 360;
  return Number.parseFloat(s);
}

function hslToSrgb(hDeg: number, sPct: number, lPct: number): Rgb01 {
  const h = normalizeHue(hDeg) / 360;
  const s = clamp01(sPct / 100);
  const l = clamp01(lPct / 100);
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number): number => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [hue2rgb(h + 1 / 3), hue2rgb(h), hue2rgb(h - 1 / 3)];
}

/**
 * Parse `#hex`, `rgb()`, `rgba()`, `hsl()`, `hsla()`, `oklch()`, or `oklab()` into OKLCH.
 */
export function parseColor(input: string): Oklch {
  const raw = input.trim();

  // Hex (#RGB, #RGBA, #RRGGBB, #RRGGBBAA)
  if (raw.startsWith("#")) {
    const hex = raw.slice(1);
    if (/^[0-9a-fA-F]{3,4}$/.test(hex)) {
      const r = Number.parseInt(hex[0] + hex[0], 16) / 255;
      const g = Number.parseInt(hex[1] + hex[1], 16) / 255;
      const b = Number.parseInt(hex[2] + hex[2], 16) / 255;
      return srgbToOklch([r, g, b]);
    }
    if (/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(hex)) {
      const r = Number.parseInt(hex.slice(0, 2), 16) / 255;
      const g = Number.parseInt(hex.slice(2, 4), 16) / 255;
      const b = Number.parseInt(hex.slice(4, 6), 16) / 255;
      return srgbToOklch([r, g, b]);
    }
    throw new Error(`Invalid hex color: "${input}"`);
  }

  // rgb() / rgba()
  const rgbMatch = /^rgba?\(\s*([^)]+)\s*\)$/i.exec(raw);
  if (rgbMatch) {
    const body = rgbMatch[1].split("/")[0].trim();
    const parts = body.includes(",") ? body.split(",") : body.split(/\s+/);
    if (parts.length < 3) throw new Error(`Invalid rgb() color: "${input}"`);
    const parseCh = (tok: string): number => {
      const t = tok.trim();
      if (t.endsWith("%")) return clamp01(Number.parseFloat(t.slice(0, -1)) / 100);
      return clamp01(Number.parseFloat(t) / 255);
    };
    const r = parseCh(parts[0]);
    const g = parseCh(parts[1]);
    const b = parseCh(parts[2]);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
      throw new Error(`Invalid rgb() channels: "${input}"`);
    }
    return srgbToOklch([r, g, b]);
  }

  // hsl() / hsla()
  const hslMatch = /^hsla?\(\s*([^)]+)\s*\)$/i.exec(raw);
  if (hslMatch) {
    const body = hslMatch[1].split("/")[0].trim();
    const parts = body.includes(",") ? body.split(",") : body.split(/\s+/);
    if (parts.length < 3) throw new Error(`Invalid hsl() color: "${input}"`);
    const h = parseAngle(parts[0]);
    const s = Number.parseFloat(parts[1].replace("%", ""));
    const l = Number.parseFloat(parts[2].replace("%", ""));
    if (Number.isNaN(h) || Number.isNaN(s) || Number.isNaN(l)) {
      throw new Error(`Invalid hsl() channels: "${input}"`);
    }
    return srgbToOklch(hslToSrgb(h, s, l));
  }

  // oklch()
  const oklchMatch = /^oklch\(\s*([^)]+)\s*\)$/i.exec(raw);
  if (oklchMatch) {
    const body = oklchMatch[1].split("/")[0].trim();
    const parts = body.split(/\s+/);
    if (parts.length < 3) throw new Error(`Invalid oklch() color: "${input}"`);
    const lRaw = parts[0].trim();
    const l = lRaw.endsWith("%") ? Number.parseFloat(lRaw.slice(0, -1)) / 100 : Number.parseFloat(lRaw);
    const cRaw = parts[1].trim();
    const c = cRaw.endsWith("%") ? (Number.parseFloat(cRaw.slice(0, -1)) / 100) * 0.4 : Number.parseFloat(cRaw);
    const h = parseAngle(parts[2]);
    if (Number.isNaN(l) || Number.isNaN(c) || Number.isNaN(h)) {
      throw new Error(`Invalid oklch() channels: "${input}"`);
    }
    return clampSrgbGamut({ l, c, h });
  }

  // oklab()
  const oklabMatch = /^oklab\(\s*([^)]+)\s*\)$/i.exec(raw);
  if (oklabMatch) {
    const body = oklabMatch[1].split("/")[0].trim();
    const parts = body.split(/\s+/);
    if (parts.length < 3) throw new Error(`Invalid oklab() color: "${input}"`);
    const lRaw = parts[0].trim();
    const l = lRaw.endsWith("%") ? Number.parseFloat(lRaw.slice(0, -1)) / 100 : Number.parseFloat(lRaw);
    const parseAB = (tok: string): number =>
      tok.endsWith("%") ? (Number.parseFloat(tok.slice(0, -1)) / 100) * 0.4 : Number.parseFloat(tok);
    const a = parseAB(parts[1].trim());
    const b = parseAB(parts[2].trim());
    if (Number.isNaN(l) || Number.isNaN(a) || Number.isNaN(b)) {
      throw new Error(`Invalid oklab() channels: "${input}"`);
    }
    return clampSrgbGamut(oklabToOklch({ l, a, b }));
  }

  throw new Error(`Unsupported color syntax: "${input}". Use #hex, rgb(), hsl(), oklch(), or oklab().`);
}
