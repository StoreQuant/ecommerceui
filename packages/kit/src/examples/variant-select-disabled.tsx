"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";

const flavors = [
  { value: "vanilla-bean", label: "Vanilla Bean" },
  { value: "dutch-chocolate", label: "Dutch Chocolate" },
  { value: "salted-caramel", label: "Salted Caramel" },
];

// The whole choice is off: the value stays on show, the menu does not open and the form receives nothing for it.
/** A disabled variant select that keeps its value readable while preventing interaction and submission. */
export default function VariantSelectDisabled() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="flavor" defaultValue="vanilla-bean" items={flavors} disabled>
        <VariantSelectTrigger aria-label="Flavor">
          <VariantSelectValue>
            {(value: string) => (
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{flavors.find((flavor) => flavor.value === value)?.label}</VariantSelectName>
                </VariantSelectInfo>
              </VariantSelectOption>
            )}
          </VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {flavors.map((flavor) => (
            <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{flavor.label}</VariantSelectName>
                </VariantSelectInfo>
              </VariantSelectOption>
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}
