import { ProductImage } from "../primitives/product-image";

/** A product image whose source fails to load, keeping its frame, alt text and placeholder mark. */
export default function ProductImageFailed() {
  return (
    <div style={{ width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio="1" src="data:image/svg+xml," alt="Daily Greens, citrus" />
    </div>
  );
}
