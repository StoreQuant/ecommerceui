"use client";

import { useCallback, useMemo, useState, type ComponentProps } from "react";
import { CommerceRootContext, usePortalContainer } from "./_lib/scope";
import { cn } from "./_lib/utils";
import type { CommerceStyle, CommerceTheme } from "./tokens";

export { usePortalContainer };

export type CommerceRootProps = Omit<ComponentProps<"div">, "style"> & {
  theme?: CommerceTheme;
  motion?: "auto" | "off";
  style?: CommerceStyle;
};

/** The token scope. Every component renders inside one; roots side by side keep their own themes. */
export function CommerceRoot({ theme = "light", motion = "auto", className, ref, children, ...props }: CommerceRootProps) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  // The root keeps its own node for the portal container and still hands it to the caller's ref.
  const attach = useCallback(
    (element: HTMLDivElement | null) => {
      setNode(element);
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref],
  );
  const context = useMemo(() => ({ inRoot: true, portalContainer: node }), [node]);
  return (
    <div
      data-slot="commerce-root" part="commerce-root"
      data-theme={theme}
      data-motion={motion}
      className={cn("cui-root", className)}
      ref={attach}
      {...props}
    >
      <CommerceRootContext.Provider value={context}>{children}</CommerceRootContext.Provider>
    </div>
  );
}
