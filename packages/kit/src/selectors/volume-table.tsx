"use client";

import { Radio } from "@base-ui/react/radio";
import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useMemo, useState, type ComponentProps } from "react";
import { ChoiceGroup, type ChoiceGroupProps } from "../primitives/_lib/choice";
import { createLabelScope } from "../primitives/_lib/labels";
import { CommerceScope } from "../primitives/_lib/scope";
import "./volume-table.css";

/* ---------------------------------------------------------------------------------------------
 * VolumeTable: quantity tiers and what each one costs, as a framed table under a header band.
 * Rows are either a reference (`VolumeTableRow`) or a choice (`VolumeTableOption` inside a
 * `VolumeTableGroup`, a Base UI radio group): arrows move and choose, and the form receives the
 * chosen tier's value. Every row shares the table's columns (tier, value, label), so quantities,
 * prices and tags line up down the table. Prices arrive formatted; nothing here computes them.
 * ------------------------------------------------------------------------------------------- */

/** The header names the group of options below it, or the list of reference rows. */
const TableLabels = createLabelScope("VolumeTable", ["VolumeTableHeader"]);

/** A table of reference rows is a list: each row says it is mounted, and the table and its rows take the list roles. */
const RowList = createContext<{ list: boolean; register: () => () => void }>({ list: false, register: () => () => {} });

export type VolumeTableProps = ComponentProps<"div"> & {
  /** Where a row's label goes. `auto` keeps it in the last column while the table is 376px or wider and moves it under the tier in a narrower one; `below` keeps it under the tier at every width, for tags or unit prices too long to share a line. */
  labelPlacement?: "auto" | "below" | undefined;
};

export function VolumeTable({ labelPlacement = "auto", className, children, ...props }: VolumeTableProps) {
  const labels = TableLabels.useScope();
  const [mounted, setMounted] = useState(false);
  const [rows, setRows] = useState(0);
  // Runs after the rows' own effects, so the first registered render replaces the assumption in one pass.
  useEffect(() => setMounted(true), []);
  const register = useCallback(() => {
    setRows((count) => count + 1);
    return () => setRows((count) => count - 1);
  }, []);
  // Until the rows have registered, rows passed as direct children say so: the server's HTML is already a list.
  const list = mounted ? rows > 0 : Children.toArray(children).some((child) => isValidElement(child) && child.type === VolumeTableRow);
  const rowList = useMemo(() => ({ list, register }), [list, register]);
  return (
    <CommerceScope>
      <TableLabels.Provider value={labels}>
        <RowList.Provider value={rowList}>
          <div
            data-slot="volume-table"
            part="volume-table"
            data-label-placement={labelPlacement}
            role={list ? "list" : undefined}
            aria-labelledby={list && !props["aria-label"] ? labels.labelledBy : undefined}
            className={className}
            {...props}
          >
            {children}
          </div>
        </RowList.Provider>
      </TableLabels.Provider>
    </CommerceScope>
  );
}

/** The band on top, such as “Buy more, save more”. It names a group of options below it. */
export function VolumeTableHeader({ className, id: ownId, ...props }: ComponentProps<"div">) {
  const id = TableLabels.usePart("name", "VolumeTableHeader", ownId);
  return <div data-slot="volume-table-header" part="volume-table-header" id={id} className={className} {...props} />;
}

export type VolumeTableGroupProps = Omit<ChoiceGroupProps, "labels">;

/** Makes its options one choice, named by the header. `name` submits the chosen option's value with the form. */
export function VolumeTableGroup(props: VolumeTableGroupProps) {
  const labels = TableLabels.useLabels();
  return <ChoiceGroup data-slot="volume-table-group" part="volume-table-group" labels={labels && { labelledBy: labels.labelledBy, describedBy: undefined }} {...props} />;
}

export type VolumeTableOptionProps = Omit<ComponentProps<typeof Radio.Root>, "value"> & {
  /** What the form receives when this tier is chosen. */
  value: string;
};

/** A tier the shopper can choose. It draws its own radio mark before its content; the content is its accessible name. */
export function VolumeTableOption({ className, children, ...props }: VolumeTableOptionProps) {
  return (
    <Radio.Root data-slot="volume-table-option" part="volume-table-option" className={className} {...props}>
      <span data-slot="volume-table-indicator" part="volume-table-indicator" aria-hidden="true" />
      {children}
    </Radio.Root>
  );
}

export type VolumeTableRowProps = ComponentProps<"div"> & {
  /** Highlights the row and marks it `aria-current`, for example the tier the current quantity falls in. */
  selected?: boolean | undefined;
};

/** A reference row that is not a choice: one item of the list its table becomes. */
export function VolumeTableRow({ selected, className, ...props }: VolumeTableRowProps) {
  const { list, register } = useContext(RowList);
  useEffect(() => register(), [register]);
  return (
    <div
      data-slot="volume-table-row"
      part="volume-table-row"
      role={list ? "listitem" : undefined}
      data-selected={selected || undefined}
      aria-current={selected ? "true" : undefined}
      className={className}
      {...props}
    />
  );
}

/** The start of a row: the quantity, such as “4 bottles”. */
export function VolumeTableTier({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="volume-table-tier" part="volume-table-tier" className={className} {...props} />;
}

/** Plain text toward the end of a row, in a column of its own: what the tier costs or saves, such as “$33.74 each” or “15% off”. */
export function VolumeTableValue({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="volume-table-value" part="volume-table-value" className={className} {...props} />;
}

export type VolumeTableLabelProps = ComponentProps<"span"> & {
  /** `positive` for a perk the tier earns (free shipping), `urgency` for scarcity or a deadline (only 4 left, ends tonight), `neutral` for a plain fact: a cost the tier still carries ($6.99 shipping) or why it cannot be chosen (sold out). */
  tone?: "positive" | "urgency" | "neutral" | undefined;
};

/** A small tag at the end of a row, such as “Free shipping” or “$6.99 shipping”. */
export function VolumeTableLabel({ tone = "positive", className, ...props }: VolumeTableLabelProps) {
  return <span data-slot="volume-table-label" part="volume-table-label" data-tone={tone} className={className} {...props} />;
}
