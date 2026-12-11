"use client";

import { RadioGroup } from "@base-ui/react/radio-group";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ComponentProps } from "react";
import type { Labels } from "./labels";
import { useControllableState } from "./utils";

/* ---------------------------------------------------------------------------------------------
 * Choice group: one value among options, under every "pick one" family (selector cards, variant
 * swatches, volume tiers). It owns what must be the same everywhere a shopper picks one thing:
 *   - the value: controlled when `value` is defined; `null` chooses nothing, and `onValueChange`
 *     hears only a real choice, never a reset to nothing;
 *   - form submission: a Base UI radio group, so the form receives `name=value`, the arrows move
 *     and choose, and a disabled option is shown but never chosen;
 *   - a form reset: the group goes back to its first choice with the form, so it never shows one
 *     option while the form submits another;
 *   - the accessible name: `aria-label` when given, otherwise the ids from the family's label
 *     scope (a title, a swatch label, a table header).
 * Options read the chosen value and the group's disabled state through `useChoice`.
 * ------------------------------------------------------------------------------------------- */

type ChoiceState = { value: string | null; disabled: boolean };
const ChoiceContext = createContext<ChoiceState | null>(null);

/** The nearest group's chosen value and disabled state; null outside a group. */
export function useChoice(): ChoiceState | null {
  return useContext(ChoiceContext);
}

export type ChoiceValueProps = {
  /** The chosen option, controlled. `null` chooses nothing. */
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  /** Called with the option the shopper chose. */
  onValueChange?: ((value: string) => void) | undefined;
};

export type ChoiceGroupProps = Omit<ComponentProps<typeof RadioGroup>, "value" | "defaultValue" | "onValueChange"> &
  ChoiceValueProps & {
    /** Ids from the family's label scope. Ignored for the name when the group has its own `aria-label`. */
    labels?: Labels | null | undefined;
  };

export function ChoiceGroup({ value, defaultValue, onValueChange, labels, disabled = false, ref, ...props }: ChoiceGroupProps) {
  const [current, setCurrent] = useControllableState<string | null>({
    value,
    defaultValue: defaultValue ?? null,
    onChange: (next) => {
      if (next !== null) onValueChange?.(next);
    },
  });
  // The group keeps its own node to find its radios and still hands it to the caller's ref.
  const group = useRef<HTMLDivElement | null>(null);
  const attach = useCallback(
    (element: HTMLDivElement | null) => {
      group.current = element;
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref],
  );
  // A form reset puts every hidden radio back to its first state without telling React, so the group would show one
  // option and the form submit another. The group follows the reset (a controlled one asks its owner through
  // `onValueChange`), and once the browser has reset the radios, they take what the group shows. The listener is on
  // the root node, so it keeps hearing whichever form the radios belong to.
  const shown = useRef(current);
  shown.current = current;
  useEffect(() => {
    const node = group.current;
    if (!node) return;
    const root = node.getRootNode();
    // Its own radios only: a group nested in an option keeps its own.
    const radios = () => [...node.querySelectorAll<HTMLInputElement>('input[type="radio"]')].filter((input) => input.closest('[role="radiogroup"]') === node);
    let settle: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      const inputs = radios();
      if (!inputs.some((input) => input.form === event.target)) return;
      const first = inputs.find((input) => input.defaultChecked)?.value ?? null;
      if (first !== shown.current) setCurrent(first);
      clearTimeout(settle);
      // The event comes before the browser's own reset, so this waits for it.
      settle = setTimeout(() => {
        for (const input of radios()) input.checked = input.value === shown.current;
      });
    };
    root.addEventListener("reset", reset);
    return () => {
      clearTimeout(settle);
      root.removeEventListener("reset", reset);
    };
  }, [setCurrent]);
  const state = useMemo(() => ({ value: current, disabled }), [current, disabled]);
  return (
    <ChoiceContext.Provider value={state}>
      <RadioGroup
        aria-labelledby={props["aria-label"] ? undefined : labels?.labelledBy}
        aria-describedby={labels?.describedBy}
        {...props}
        ref={attach}
        value={current}
        onValueChange={(next) => setCurrent(next as string)}
        disabled={disabled}
      />
    </ChoiceContext.Provider>
  );
}
