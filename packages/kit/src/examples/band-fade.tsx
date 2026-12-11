"use client";

import { type CommerceStyle } from "../primitives/tokens";

/**
 * Three bands that fade into each other instead of cutting: a tint, the page ground and the brand's subtle fill. The
 * first fades out to the ground at its bottom (`--cui-band-fade-to`); the third, painted by its own fill rather than a
 * role class, fades in from the ground at its top (`--cui-band-fade-from`) over 200px, 120px on a phone.
 */
const BAND: CommerceStyle = { paddingBlock: "calc(var(--ec-space-unit) * 40)" };

const FADE_OUT = { "--cui-band-fade-to": "var(--ec-bg)" } as CommerceStyle;

const FADE_IN = {
  "--cui-band-fade-from": "var(--ec-bg)",
  "--cui-band-fade-top": "200px",
  "--cui-band-fade-top-phone": "120px",
  background: "var(--ec-brand-subtle)",
  color: "var(--ec-ink)",
} as CommerceStyle;

const COPY = [
  { title: "Brewed cold, never bitter", body: "Twelve hours in cold water draws out the sweetness and leaves the acid behind." },
  { title: "Fifteen grams of protein a cup", body: "Whey isolate dissolves in hot or iced coffee with no clumps and no chalky finish." },
  { title: "Ready in ten seconds", body: "One scoop, a stir, and the first sip tastes like the café down the street." },
];

export default function BandFade() {
  return (
    <div style={{ width: "100%" }}>
      {COPY.map((band, index) => (
        <section
          key={band.title}
          className={index === 0 ? "ec-band-tint ec-band-fade" : index === 1 ? "ec-band" : "ec-band-fade"}
          style={{ ...BAND, ...(index === 0 ? FADE_OUT : index === 2 ? FADE_IN : null) }}
        >
          <div className="ec-container" style={{ display: "grid", gap: "var(--cui-space-3)", textAlign: "center" }}>
            <h2 className="ec-h2">{band.title}</h2>
            <p className="ec-lead">{band.body}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
