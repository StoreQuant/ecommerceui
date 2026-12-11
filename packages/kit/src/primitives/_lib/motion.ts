import { tokens, type TokenName } from "../tokens";

/** Motion runs only on a value change, never on first render, and never when reduced or switched off. */
export function motionAllowed(node: HTMLElement): boolean {
  return (
    typeof node.animate === "function" &&
    node.closest(".cui-root")?.getAttribute("data-motion") !== "off" &&
    !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

export function motionToken(node: HTMLElement, name: TokenName): string {
  return getComputedStyle(node).getPropertyValue(`--cui-${name}`).trim() || tokens[name].value;
}

export function motionMs(node: HTMLElement, name: TokenName): number {
  const value = motionToken(node, name);
  const ms = parseFloat(value) * (value.endsWith("ms") ? 1 : value.endsWith("s") ? 1000 : 1);
  return Number.isFinite(ms) ? Math.max(0, ms) : parseFloat(tokens[name].value);
}

/** Cancellation is normal when values change quickly or a consumer unmounts. */
export function animate(node: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions): Animation {
  const animation = node.animate(frames, options);
  void animation.finished.catch(() => {});
  return animation;
}

/** The pop-in every changing value uses: rise from below with a little blur. */
export function popIn(node: HTMLElement, options: { direction?: 1 | -1; delay?: number; duration?: TokenName } = {}) {
  const distance = motionToken(node, "motion-distance");
  return animate(
    node,
    [
      {
        opacity: 0,
        transform: `translateY(${options.direction === -1 ? "-" : ""}${distance})`,
        filter: `blur(${motionToken(node, "motion-blur")})`,
      },
      { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
    ],
    {
      duration: motionMs(node, options.duration ?? "duration-slow"),
      delay: options.delay ?? 0,
      easing: motionToken(node, "ease-spring"),
      fill: "backwards",
    },
  );
}
