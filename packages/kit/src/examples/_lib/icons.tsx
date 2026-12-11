/**
 * Stroke icons for the button examples. Each fills about 18 of the 24 units at a 2 unit stroke, so in a button's 20px
 * icon slot it carries the weight of the 16px semibold label beside it. Storefronts bring their own icon set.
 */
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function BagIcon() {
  return (
    <svg {...base}>
      <path d="M3.5 7.5h17l-1.25 13.5H4.75L3.5 7.5Z" />
      <path d="M8 7.5V6.5a4 4 0 0 1 8 0v1" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg {...base}>
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg {...base}>
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}
