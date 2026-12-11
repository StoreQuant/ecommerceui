import { ProductImage } from "../primitives/product-image";

/** A product image frame with no source, showing the built-in placeholder mark. */
export default function ProductImagePlaceholder() {
  return (
    <div style={{ width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio="1" />
    </div>
  );
}
