"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import "../../styles/ec-theme.tokens.css";
import "../../styles/tokens.css";
import "../base.css";

export type CommerceRootContextValue = {
  /** True when inside an explicit `<CommerceRoot>` or an automatic `<CommerceScope>`. */
  inRoot: boolean;
  /** The DOM element portals mount into so they stay inside `.cui-root`. */
  portalContainer: HTMLElement | null;
};

export const CommerceRootContext = createContext<CommerceRootContextValue>({
  inRoot: false,
  portalContainer: null,
});

/** The element dialogs, drawers and selects portal into, so they keep the root's theme and overrides. */
export function usePortalContainer() {
  return useContext(CommerceRootContext).portalContainer;
}

/** Whether the component already renders inside a `<CommerceRoot>` or automatic scope. */
export function useInCommerceRoot() {
  return useContext(CommerceRootContext).inRoot;
}

const AUTO_ROOT_STYLE = { display: "contents" } as const;

function AutoCommerceRoot({ as, children }: { as: "div" | "span"; children: ReactNode }) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const value = useMemo<CommerceRootContextValue>(() => ({ inRoot: true, portalContainer: node }), [node]);
  const content = <CommerceRootContext.Provider value={value}>{children}</CommerceRootContext.Provider>;
  if (as === "span") {
    return (
      <span
        data-slot="commerce-root"
        part="commerce-root"
        data-theme="light"
        data-motion="auto"
        data-auto-root=""
        className="cui-root"
        style={AUTO_ROOT_STYLE}
        ref={setNode}
      >
        {content}
      </span>
    );
  }
  return (
    <div
      data-slot="commerce-root"
      part="commerce-root"
      data-theme="light"
      data-motion="auto"
      data-auto-root=""
      className="cui-root"
      style={AUTO_ROOT_STYLE}
      ref={setNode}
    >
      {content}
    </div>
  );
}

/**
 * Provides `.cui-root` and a portal container automatically when a component renders outside a `<CommerceRoot>`.
 * Inside an existing `<CommerceRoot>` (or an outer `<CommerceScope>`), renders children directly with no extra DOM.
 */
export function CommerceScope({ as = "div", children }: { as?: "div" | "span"; children: ReactNode }) {
  const { inRoot } = useContext(CommerceRootContext);
  if (inRoot) return <>{children}</>;
  return <AutoCommerceRoot as={as}>{children}</AutoCommerceRoot>;
}
