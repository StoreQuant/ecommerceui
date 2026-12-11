import { ProductImage } from "../primitives/product-image";
import { SAMPLE_PHOTO } from "./_lib/placeholder";

export const previews = [
  { label: "Square", props: { ratio: "1" } },
  { label: "Portrait 4:5", props: { ratio: "4 / 5" } },
  { label: "Landscape 3:2", props: { ratio: "3 / 2" } },
];

/** The same product photo cropped into square, 4:5 portrait and 3:2 landscape frames. */
export default function ProductImageRatios({ ratio = "1" }: { ratio?: string }) {
  return (
    <div style={{ width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio={ratio} src={SAMPLE_PHOTO} alt="Daily Greens, citrus" />
    </div>
  );
}
