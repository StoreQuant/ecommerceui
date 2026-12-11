import { Checkbox } from "../primitives/checkbox";

export const previews = [
  { label: "Unchecked", props: { checked: false } },
  { label: "Checked", props: { checked: true } },
];

/** Disabled unchecked and checked checkboxes with descriptions explaining why. */
export default function CheckboxDisabled({ checked = false }: { checked?: boolean }) {
  return checked ? (
    <Checkbox key="checked" name="tracking" disabled defaultChecked label="Tracked delivery" description="Included with every order." />
  ) : (
    <Checkbox key="unchecked" name="gift-wrap" disabled label="Gift wrap this order" description="Not available for subscription orders." />
  );
}
