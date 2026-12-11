import { VariantSelectNative } from "../primitives/variant-select";

/** A styled native select element matching the variant select trigger height, type and chevron. */
export default function VariantSelectNativeExample() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelectNative name="size" defaultValue="s" aria-label="Size">
        <option value="s">Women S</option>
        <option value="m">Women M</option>
        <option value="l">Women L</option>
        <option value="xl">Women XL</option>
        <option value="2xl">Women 2XL</option>
      </VariantSelectNative>
    </div>
  );
}
