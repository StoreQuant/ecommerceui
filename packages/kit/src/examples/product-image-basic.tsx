import { ProductImage } from "../primitives/product-image";
import { SAMPLE_PHOTO } from "./_lib/placeholder";

/** A product image held in a 4:5 portrait frame. */
export default function ProductImageBasic() {
  return (
    <div style={{ width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio="4 / 5" src={SAMPLE_PHOTO} alt="Daily Greens, citrus" />
    </div>
  );
}
