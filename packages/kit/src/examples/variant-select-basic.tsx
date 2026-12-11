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

/** A plain flavor select showing the chosen option in the trigger and a checkmark in the menu. */
export default function VariantSelectBasic() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="flavor" defaultValue="vanilla-bean" items={flavors}>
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
