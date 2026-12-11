import { PromoBar, PromoBarAction, PromoBarContent, PromoBarTitle } from "../widgets/promo-bar";

export const previews = [
  { label: "Sale", props: { variant: "sale" } },
  { label: "Tint", props: { variant: "tint" } },
  { label: "Inverse", props: { variant: "inverse" } },
];

/** The sale fill and its tint carry a discount, and link to what is on sale. */
const sale = { name: "Fall sale", title: "Fall sale: 30% off everything", action: "Shop the sale", href: "#fall-sale" };

/** The inverse strip carries news that is not a discount: here, a product that has just arrived. */
const arrival = { name: "New arrival", title: "Mushroom Matcha has arrived", action: "Shop matcha", href: "#mushroom-matcha" };

/** A real page links to the collection or the product: `href="/collections/sale"`. */
export default function PromoBarLink({ variant = "sale" }: { variant?: "sale" | "tint" | "inverse" }) {
  const copy = variant === "inverse" ? arrival : sale;
  return (
    <PromoBar variant={variant} aria-label={copy.name}>
      <PromoBarContent>
        <PromoBarTitle>{copy.title}</PromoBarTitle>
      </PromoBarContent>
      <PromoBarAction href={copy.href}>{copy.action}</PromoBarAction>
    </PromoBar>
  );
}
