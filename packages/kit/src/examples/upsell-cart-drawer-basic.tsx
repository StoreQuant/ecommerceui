"use client";

import { Gift, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Badge } from "../primitives/badge";
import { Button, ButtonIcon, ButtonText } from "../primitives/button";
import { UpsellCartDrawer, type CartLineItem, type CartUpsellItem } from "../widgets/upsell-cart-drawer";
import { Placeholder } from "./_lib/placeholder";

const INITIAL_ITEMS: readonly CartLineItem[] = [
  {
    id: "ritual-3pk",
    title: "3-Pack Ritual",
    variant: "90 servings",
    quantity: 1,
    unitPriceCents: 9360,
    compareAtUnitCents: 17700,
    media: <Placeholder ratio="square-1x1" />,
  },
];

const UPSELL_CATALOG: readonly CartUpsellItem[] = [
  {
    id: "travel-tin",
    title: "Add Travel Ritual Tin (10 Stick Packs)",
    subtitle: "TSA-ready single serves for flights & desk days. 45% off with your order.",
    priceCents: 1400,
    compareAtCents: 2500,
    media: <Placeholder ratio="square-1x1" />,
  },
  {
    id: "glass-tumbler",
    title: "Borosilicate Ritual Tumbler",
    subtitle: "Double-wall insulated glass with bamboo lid",
    priceCents: 1900,
    compareAtCents: 3200,
    media: <Placeholder ratio="square-1x1" />,
  },
];

const MILESTONES = [
  { thresholdCents: 6000, label: "Free Express Shipping" },
  { thresholdCents: 10000, label: "Free Steel Frother" },
] as const;

/** A slide-over cart drawer with dual reward milestones, quantity steppers and one-click order bumps. */
export default function UpsellCartDrawerBasic() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<CartLineItem[]>(() => [...INITIAL_ITEMS]);
  const [status, setStatus] = useState<string | null>(null);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddUpsell = (upsell: CartUpsellItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === upsell.id);
      if (existing) {
        return prev.map((i) => (i.id === upsell.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: upsell.id,
          title: upsell.title,
          quantity: 1,
          unitPriceCents: upsell.priceCents,
          compareAtUnitCents: upsell.compareAtCents,
          media: upsell.media,
        },
      ];
    });
  };

  return (
    <div
      style={{
        display: "grid",
        gap: "var(--cui-space-4)",
        padding: "var(--cui-space-5)",
        borderRadius: "var(--cui-radius-card)",
        border: "1px solid var(--cui-border)",
        background: "var(--cui-background)",
      }}
    >
      <div style={{ display: "grid", gap: "var(--cui-space-2)" }}>
        <div>
          <Badge variant="positive" size="sm">
            <Gift size={12} aria-hidden="true" />
            <span>2 milestones active</span>
          </Badge>
        </div>
        <h3
          style={{
            margin: 0,
            fontFamily: "var(--cui-font-display)",
            fontSize: "var(--cui-text-lg)",
            fontWeight: "var(--cui-weight-bold)",
            lineHeight: "var(--cui-leading-tight)",
            color: "var(--cui-foreground)",
          }}
        >
          Interactive Slide-Over Cart Sheet
        </h3>
        <p
          style={{
            margin: 0,
            fontSize: "var(--cui-text-sm)",
            lineHeight: "var(--cui-leading-normal)",
            color: "var(--cui-muted-foreground)",
          }}
        >
          Click below to launch the live Base UI cart drawer with live quantity steppers, milestone progress bar, and
          1-click upsells.
        </p>
      </div>

      <div>
        <UpsellCartDrawer
          open={open}
          onOpenChange={setOpen}
          items={items}
          onQuantityChange={(id, qty) => {
            if (qty <= 0) {
              setItems((prev) => prev.filter((i) => i.id !== id));
            } else {
              setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
            }
          }}
          onRemoveItem={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
          upsells={UPSELL_CATALOG}
          onAddUpsell={handleAddUpsell}
          freeShippingThresholdCents={6000}
          milestones={MILESTONES}
          onCheckout={(summary) => {
            setOpen(false);
            setStatus(`Checkout launched (${summary.itemCount} items)`);
          }}
          trigger={
            <Button type="button">
              <ButtonIcon position="start">
                <ShoppingBag size={16} aria-hidden="true" />
              </ButtonIcon>
              <ButtonText>Open Your Bag ({itemCount})</ButtonText>
            </Button>
          }
        />
      </div>

      {status ? (
        <p
          role="status"
          style={{
            margin: 0,
            fontSize: "var(--cui-text-xs)",
            fontWeight: "var(--cui-weight-semibold)",
            color: "var(--cui-positive)",
          }}
        >
          {status}
        </p>
      ) : null}
    </div>
  );
}
