"use client";

import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";
import { createContext, useContext, useMemo, type ComponentProps, type CSSProperties } from "react";
import { CardContext } from "../primitives/_lib/card-context";
import { CommerceScope } from "../primitives/_lib/scope";
import { VariantSelectDisabledContext } from "../primitives/variant-select";
import "./variant-matrix.css";

/* ---------------------------------------------------------------------------------------------
 * VariantMatrix: aligned per-unit variant selector grid (e.g. Size × Color for Unit 1, Unit 2).
 * Renders a `role="group"` container with optional column headers and per-unit `role="group"`
 * rows, an optional leading unit-number rail (`step`, `hash`, or `none`), and equal-width cells
 * that fit cleanly down to 390px phones without horizontal overflow.
 * ------------------------------------------------------------------------------------------- */

export type VariantMatrixNumberStyle = "hash" | "step" | "none";

type VariantMatrixContextValue = {
  columns: number;
  numberStyle: VariantMatrixNumberStyle;
  disabled: boolean;
};

const VariantMatrixContext = createContext<VariantMatrixContextValue | null>(null);

function useVariantMatrix(part: string): VariantMatrixContextValue {
  const context = useContext(VariantMatrixContext);
  if (!context) throw new Error(`<${part}> must be inside <VariantMatrix>.`);
  return context;
}

export type VariantMatrixProps = ComponentProps<"div"> & {
  /** Number of control columns (excluding optional unit-number rail). */
  columns: number;
  /** Row number display: `hash` ("#1"), `step` (circled "1"), or `none`. Default `"step"`. */
  numberStyle?: VariantMatrixNumberStyle | undefined;
  /** Disables all nested controls (also inherits disabled state if inside a disabled SelectorCard via CSS/context). */
  disabled?: boolean | undefined;
};

/** Per-unit variant selector grid: optional column header over numbered unit rows. */
export function VariantMatrix({
  columns,
  numberStyle = "step",
  disabled,
  role,
  className,
  style,
  children,
  ...props
}: VariantMatrixProps) {
  const card = useContext(CardContext);
  const isDisabled = Boolean(disabled || card?.disabled);
  const colCount = Math.max(1, Math.floor(columns));

  const context = useMemo<VariantMatrixContextValue>(
    () => ({ columns: colCount, numberStyle, disabled: isDisabled }),
    [colCount, numberStyle, isDisabled],
  );

  return (
    <CommerceScope>
      <VariantSelectDisabledContext.Provider value={isDisabled}>
        <VariantMatrixContext.Provider value={context}>
          <Fieldset.Root
            disabled={isDisabled}
            render={(fieldsetProps) => {
              const { disabled: _disabled, ...restFieldsetProps } = fieldsetProps as ComponentProps<"div"> & {
                disabled?: boolean | undefined;
              };
              return (
                <div
                  {...restFieldsetProps}
                  {...props}
                  role={role ?? "group"}
                  data-slot="variant-matrix"
                  part="variant-matrix"
                  data-columns={colCount}
                  data-number-style={numberStyle}
                  data-disabled={isDisabled || undefined}
                  className={className}
                  style={{ "--_cui-matrix-columns": colCount, ...(style as CSSProperties) } as CSSProperties}
                />
              );
            }}
          >
            {children}
          </Fieldset.Root>
        </VariantMatrixContext.Provider>
      </VariantSelectDisabledContext.Provider>
    </CommerceScope>
  );
}

export type VariantMatrixHeaderProps = ComponentProps<"div">;

/** Aligned column-label row; inserts a leading spacer automatically when the number rail is visible. */
export function VariantMatrixHeader({ className, children, ...props }: VariantMatrixHeaderProps) {
  const matrix = useVariantMatrix("VariantMatrixHeader");
  const hasNumberCol = matrix.numberStyle !== "none";
  return (
    <div data-slot="variant-matrix-header" part="variant-matrix-header" className={className} {...props}>
      {hasNumberCol ? (
        <span data-slot="variant-matrix-spacer" part="variant-matrix-spacer" aria-hidden="true" />
      ) : null}
      {children}
    </div>
  );
}

export type VariantMatrixColumnProps = ComponentProps<"div">;

/** One column heading inside `VariantMatrixHeader` (e.g. "Select Size", "Select Color"). */
export function VariantMatrixColumn({ className, ...props }: VariantMatrixColumnProps) {
  return <div data-slot="variant-matrix-column" part="variant-matrix-column" className={className} {...props} />;
}

export type VariantMatrixRowProps = ComponentProps<"div"> & {
  /** Display number or label ("1", "#1", "Unit 1"). */
  number?: string | number | undefined;
  /** Emphasizes the unit badge (e.g. active dark circle for step 1). */
  active?: boolean | undefined;
  /** Accessible row group label (e.g. "Unit 1"). */
  label?: string | undefined;
};

function formatNumberBadge(number: string | number, style: VariantMatrixNumberStyle): string {
  const text = String(number).trim();
  if (style === "hash") {
    if (typeof number === "number" || /^\d+$/.test(text)) return `#${text}`;
  }
  return text;
}

function defaultRowLabel(number: string | number | undefined): string | undefined {
  if (number == null) return undefined;
  const text = String(number).trim();
  if (!text) return undefined;
  if (/^\d+$/.test(text)) return `Unit ${text}`;
  if (/^#\d+$/.test(text)) return `Unit ${text.slice(1)}`;
  return text;
}

/** One unit row (`role="group"`) holding its optional number badge and control cells. */
export function VariantMatrixRow({
  number,
  active,
  label,
  role,
  "aria-label": ariaLabel,
  className,
  children,
  ...props
}: VariantMatrixRowProps) {
  const matrix = useVariantMatrix("VariantMatrixRow");
  const hasNumberCol = matrix.numberStyle !== "none";
  const resolvedLabel = ariaLabel ?? label ?? defaultRowLabel(number);

  return (
    <div
      data-slot="variant-matrix-row"
      part="variant-matrix-row"
      data-active={active ? "" : undefined}
      role={role ?? "group"}
      aria-label={resolvedLabel}
      className={className}
      {...props}
    >
      {hasNumberCol ? (
        number != null ? (
          <div data-slot="variant-matrix-number" part="variant-matrix-number" aria-hidden="true">
            {formatNumberBadge(number, matrix.numberStyle)}
          </div>
        ) : (
          <span data-slot="variant-matrix-spacer" part="variant-matrix-spacer" aria-hidden="true" />
        )
      ) : null}
      {children}
    </div>
  );
}

export type VariantMatrixCellProps = ComponentProps<"div">;

/** One control cell inside `VariantMatrixRow`. Marked interactive so clicks never toggle an enclosing `SelectorCard`. */
export function VariantMatrixCell({ className, children, ...props }: VariantMatrixCellProps) {
  const matrix = useVariantMatrix("VariantMatrixCell");
  return (
    <Field.Root
      disabled={matrix.disabled}
      render={(fieldProps) => (
        <div
          data-slot="variant-matrix-cell"
          part="variant-matrix-cell"
          data-cui-interactive=""
          className={className}
          {...props}
        >
          {fieldProps.children}
        </div>
      )}
    >
      {children}
    </Field.Root>
  );
}
