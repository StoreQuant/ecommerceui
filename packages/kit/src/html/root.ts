import { attrs, esc } from "./internal";

/**
 * Legacy placeholder token for themes that rewrite the stylesheet URL server-side.
 * By default, {@link declarativeRoot} points at the hosted stylesheet {@link DEFAULT_STYLESHEET_URL}
 * so saved HTML files render styled out of the box without any manual string replacement.
 */
export const STYLESHEET_PLACEHOLDER = "__EC_STYLESHEET_URL__";

/** Public hosted Shadow DOM stylesheet matching `/kit/html.js`. */
export const DEFAULT_STYLESHEET_URL = "https://ecommerceui.com/kit/shadow.css";

/** What every root needs before its sheet arrives: a block box, border-box sizing and the visually hidden text. */
export const BASE_CRITICAL =
  ":host{display:block}*,*::before,*::after{box-sizing:border-box}" +
  ".cui-sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}" +
  "[data-skeleton]{padding-inline:2.5em;border-radius:var(--ec-radius-input,var(--cui-radius-control,6px));background:var(--ec-surface,var(--cui-muted-strong,oklch(94% 0 0)));color:transparent}";

export type DeclarativeRootOptions = {
  /** The host element, such as `ec-price`. */
  host: string;
  /** The family's shadow content, from one of the renderers. */
  content: string;
  /** The family's critical rules (its `*_CRITICAL`), inlined before the `<link>`. */
  critical: string;
  /** The stylesheet URL; default {@link DEFAULT_STYLESHEET_URL}. */
  stylesheet?: string | undefined;
  /** Attributes on the host, such as `data-theme` for a preset or the element's own copy attributes. */
  attributes?: Record<string, string | number | boolean | null | undefined> | undefined;
};

/**
 * A host with an open declarative shadow root: a critical inline `<style>`, then a `<link>` to the shared sheet, then
 * the content (decisions 616, 617). The parser attaches it on first load; an element finding the template still in its
 * light DOM (a section re-render through innerHTML or DOMParser) attaches it itself.
 */
export function declarativeRoot({ host, content, critical, stylesheet = DEFAULT_STYLESHEET_URL, attributes = {} }: DeclarativeRootOptions): string {
  if (!/^[a-z][a-z0-9]*-[a-z0-9-]*$/.test(host)) throw new Error(`"${host}" is not a custom element name.`);
  return (
    `<${host}${attrs(attributes)}><template shadowrootmode="open">` +
    `<style>${BASE_CRITICAL}${critical}</style><link rel="stylesheet" href="${esc(stylesheet)}">` +
    `${content}</template></${host}>`
  );
}
