"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useState } from "react";

/* ---------------------------------------------------------------------------------------------
 * Label scopes: how a control learns which parts name and describe it. A card's title, a swatch
 * group's label, a table's header are separate parts the developer places anywhere inside; each
 * registers its id while mounted, and the control reads `aria-labelledby` and `aria-describedby`
 * from the scope. Every component makes its own scope, so scopes nest without leaking.
 * ------------------------------------------------------------------------------------------- */

export type Labels = {
  /** Space-separated ids of the naming parts, in mount order; undefined when none is mounted. */
  labelledBy: string | undefined;
  describedBy: string | undefined;
};

type Kind = "name" | "description";
export type LabelScope = Labels & { register: (kind: Kind, id: string) => () => void; nameId: (part: string) => string };

const slug = (part: string) => part.replace(/[A-Z]/g, (c, i: number) => (i === 0 ? "" : "-") + c.toLowerCase());

/**
 * `names` lists the parts that name the owner, one of each at most (a card's title). Their ids derive from the owner's
 * `useId`, so the owner names them in `aria-labelledby` from its first render: the server's HTML and the first client
 * render are already labelled, before any part has registered. Once mounted, the ids the parts registered replace that
 * assumption (a card with no title, or a caller's own `id`). Describing parts can repeat, so they register only.
 */
export function createLabelScope(owner: string, names: readonly string[] = []) {
  const Context = createContext<LabelScope | null>(null);

  /** The owner's side: holds the registered ids. Pass the result to `Provider` around the parts. */
  function useScope(): LabelScope {
    const base = useId();
    const [mounted, setMounted] = useState(false);
    const [named, setNames] = useState<string[]>([]);
    const [descriptions, setDescriptions] = useState<string[]>([]);
    // Runs after the parts' own effects, so the first registered render replaces the assumption in one pass.
    useEffect(() => setMounted(true), []);
    const register = useCallback((kind: Kind, id: string) => {
      const set = kind === "name" ? setNames : setDescriptions;
      set((ids) => [...ids, id]);
      return () => set((ids) => ids.filter((other) => other !== id));
    }, []);
    const nameId = useCallback((part: string) => `${base}-${slug(part)}`, [base]);
    const assumed = names.map(nameId);
    const labelledBy = (mounted ? named : assumed).join(" ") || undefined;
    const describedBy = descriptions.join(" ") || undefined;
    return useMemo(() => ({ labelledBy, describedBy, register, nameId }), [labelledBy, describedBy, register, nameId]);
  }

  /** A part's side: registers as naming or describing the owner while mounted, and returns the id to render. */
  function usePart(kind: Kind, part: string, ownId?: string | undefined): string {
    const scope = useContext(Context);
    if (!scope) throw new Error(`<${part}> must be inside <${owner}>.`);
    const generated = useId();
    const id = ownId ?? (kind === "name" && names.includes(part) ? scope.nameId(part) : generated);
    const { register } = scope;
    useEffect(() => register(kind, id), [register, kind, id]);
    return id;
  }

  /** The owner's labels read from further down, such as a group under a table's header; null outside. */
  function useLabels(): Labels | null {
    return useContext(Context);
  }

  return { Provider: Context.Provider, useScope, usePart, useLabels };
}
