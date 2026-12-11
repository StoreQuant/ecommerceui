/**
 * Multi-language conversion copy & currency formatting for @ecommerceui/kit.
 * Supports EN (USD), PT-BR (BRL), ES (EUR), DE (EUR), and FR (EUR).
 * Uses a module-level Intl.NumberFormat cache for zero-allocation formatting.
 */

export type SupportedLocale = "en" | "pt-BR" | "es" | "de" | "fr";

export type LocaleMeta = {
  locale: SupportedLocale;
  bcp47: string;
  currency: "USD" | "BRL" | "EUR";
  dir: "ltr" | "rtl";
  label: string;
};

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { locale: "en", bcp47: "en-US", currency: "USD", dir: "ltr", label: "English (USD)" },
  "pt-BR": { locale: "pt-BR", bcp47: "pt-BR", currency: "BRL", dir: "ltr", label: "Português (BRL)" },
  es: { locale: "es", bcp47: "es-ES", currency: "EUR", dir: "ltr", label: "Español (EUR)" },
  de: { locale: "de", bcp47: "de-DE", currency: "EUR", dir: "ltr", label: "Deutsch (EUR)" },
  fr: { locale: "fr", bcp47: "fr-FR", currency: "EUR", dir: "ltr", label: "Français (EUR)" },
};

export interface CommerceCopy {
  addToCart: string;
  addingToCart: string;
  addedToCart: string;
  buyNow: string;
  checkout: string;
  mostPopular: string;
  bestValue: string;
  bestSeller: string;
  savePct: string;
  saveAmount: string;
  off: string;
  free: string;
  freeGift: string;
  freeGiftIncluded: string;
  freeShipping: string;
  freeShippingUnlocked: string;
  freeShippingRemaining: string;
  subscribeAndSave: string;
  oneTimePurchase: string;
  deliverEveryDays: string;
  deliveryFrequency: string;
  every30Days: string;
  every60Days: string;
  every90Days: string;
  cancelAnytime: string;
  skipOrPauseAnytime: string;
  perUnit: string;
  perServing: string;
  compareAtLabel: string;
  quantity: string;
  soldOut: string;
  inStock: string;
  onlyLeft: string;
  guarantee30Day: string;
  chooseSupply: string;
  choosePackSize: string;
  orderSummary: string;
  subtotal: string;
  shipping: string;
  discount: string;
  total: string;
  youSave: string;
  yourCart: string;
  emptyCart: string;
  addToOrder: string;
  added: string;
  add: string;
  remove: string;
  close: string;
  buildYourBox: string;
  itemsSelected: string;
  boxFull: string;
  addMoreToUnlock: string;
  chooseAtLeast: string;
  unlockReward: string;
  unlocked: string;
  locked: string;
  scratchToReveal: string;
  before: string;
  after: string;
  compareSliderLabel: string;
}

export const LOCALES: Record<SupportedLocale, CommerceCopy> = {
  en: {
    addToCart: "Add to Cart",
    addingToCart: "Adding...",
    addedToCart: "Added to Cart",
    buyNow: "Buy Now",
    checkout: "Proceed to Checkout",
    mostPopular: "Most Popular",
    bestValue: "Best Value",
    bestSeller: "Best Seller",
    savePct: "Save {pct}%",
    saveAmount: "Save {amount}",
    off: "{pct}% OFF",
    free: "Free",
    freeGift: "Free Gift",
    freeGiftIncluded: "+ Free Gift Included",
    freeShipping: "Free Shipping",
    freeShippingUnlocked: "Free Shipping Unlocked",
    freeShippingRemaining: "Add {amount} more for Free Shipping",
    subscribeAndSave: "Subscribe & Save",
    oneTimePurchase: "One-time purchase",
    deliverEveryDays: "Deliver every {n} days",
    deliveryFrequency: "Delivery frequency",
    every30Days: "Every 30 days",
    every60Days: "Every 60 days",
    every90Days: "Every 90 days",
    cancelAnytime: "Cancel or pause anytime",
    skipOrPauseAnytime: "Skip, swap, or cancel in 1 click",
    perUnit: "{price} / unit",
    perServing: "{price} / serving",
    compareAtLabel: "Original price",
    quantity: "Quantity",
    soldOut: "Sold Out",
    inStock: "In Stock",
    onlyLeft: "Only {n} left in stock",
    guarantee30Day: "30-Day Money-Back Guarantee",
    chooseSupply: "Choose your supply",
    choosePackSize: "Select your pack size",
    orderSummary: "Order summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    discount: "Discount",
    total: "Total",
    youSave: "You save {amount}",
    yourCart: "Your Cart",
    emptyCart: "Your cart is empty",
    addToOrder: "Add to your order",
    added: "Added",
    add: "Add",
    remove: "Remove",
    close: "Close",
    buildYourBox: "Build Your Box",
    itemsSelected: "{count} of {total} selected",
    boxFull: "Your box is full",
    addMoreToUnlock: "Add {n} more to unlock {reward}",
    chooseAtLeast: "Choose at least {n} items",
    unlockReward: "Unlock reward",
    unlocked: "Unlocked",
    locked: "Locked",
    scratchToReveal: "Scratch to reveal your offer",
    before: "Before",
    after: "After",
    compareSliderLabel: "Before and after comparison",
  },
  "pt-BR": {
    addToCart: "Adicionar ao Carrinho",
    addingToCart: "Adicionando...",
    addedToCart: "Adicionado ao Carrinho",
    buyNow: "Comprar Agora",
    checkout: "Finalizar Compra",
    mostPopular: "Mais Popular",
    bestValue: "Melhor Custo-Benefício",
    bestSeller: "Mais Vendido",
    savePct: "Economize {pct}%",
    saveAmount: "Economize {amount}",
    off: "{pct}% OFF",
    free: "Grátis",
    freeGift: "Brinde Grátis",
    freeGiftIncluded: "+ Brinde Grátis Incluso",
    freeShipping: "Frete Grátis",
    freeShippingUnlocked: "Frete Grátis Liberado",
    freeShippingRemaining: "Faltam {amount} para Frete Grátis",
    subscribeAndSave: "Assine e Economize",
    oneTimePurchase: "Compra única",
    deliverEveryDays: "Entregar a cada {n} dias",
    deliveryFrequency: "Frequência de entrega",
    every30Days: "A cada 30 dias",
    every60Days: "A cada 60 dias",
    every90Days: "A cada 90 dias",
    cancelAnytime: "Cancele ou pause quando quiser",
    skipOrPauseAnytime: "Pule, troque ou cancele em 1 clique",
    perUnit: "{price} / un.",
    perServing: "{price} / dose",
    compareAtLabel: "Preço original",
    quantity: "Quantidade",
    soldOut: "Esgotado",
    inStock: "Em Estoque",
    onlyLeft: "Restam apenas {n} unidades",
    guarantee30Day: "Garantia de 30 Dias ou Seu Dinheiro de Volta",
    chooseSupply: "Escolha seu kit",
    choosePackSize: "Selecione o tamanho do kit",
    orderSummary: "Resumo do pedido",
    subtotal: "Subtotal",
    shipping: "Frete",
    discount: "Desconto",
    total: "Total",
    youSave: "Você economiza {amount}",
    yourCart: "Seu Carrinho",
    emptyCart: "Seu carrinho está vazio",
    addToOrder: "Adicione ao seu pedido",
    added: "Adicionado",
    add: "Adicionar",
    remove: "Remover",
    close: "Fechar",
    buildYourBox: "Monte Sua Caixa",
    itemsSelected: "{count} de {total} selecionados",
    boxFull: "Sua caixa está completa",
    addMoreToUnlock: "Adicione mais {n} para liberar {reward}",
    chooseAtLeast: "Escolha pelo menos {n} itens",
    unlockReward: "Liberar recompensa",
    unlocked: "Liberado",
    locked: "Bloqueado",
    scratchToReveal: "Raspe para revelar sua oferta",
    before: "Antes",
    after: "Depois",
    compareSliderLabel: "Comparação antes e depois",
  },
  es: {
    addToCart: "Añadir al Carrito",
    addingToCart: "Añadiendo...",
    addedToCart: "Añadido al Carrito",
    buyNow: "Comprar Ahora",
    checkout: "Finalizar Pedido",
    mostPopular: "Más Popular",
    bestValue: "Mejor Valor",
    bestSeller: "Más Vendido",
    savePct: "Ahorra {pct}%",
    saveAmount: "Ahorra {amount}",
    off: "{pct}% DTO",
    free: "Gratis",
    freeGift: "Regalo Gratis",
    freeGiftIncluded: "+ Regalo Gratis Incluido",
    freeShipping: "Envío Gratis",
    freeShippingUnlocked: "Envío Gratis Desbloqueado",
    freeShippingRemaining: "Añade {amount} más para Envío Gratis",
    subscribeAndSave: "Suscríbete y Ahorra",
    oneTimePurchase: "Compra única",
    deliverEveryDays: "Entregar cada {n} días",
    deliveryFrequency: "Frecuencia de entrega",
    every30Days: "Cada 30 días",
    every60Days: "Cada 60 días",
    every90Days: "Cada 90 días",
    cancelAnytime: "Cancela o pausa cuando quieras",
    skipOrPauseAnytime: "Salta, cambia o cancela en 1 clic",
    perUnit: "{price} / ud.",
    perServing: "{price} / dosis",
    compareAtLabel: "Precio original",
    quantity: "Cantidad",
    soldOut: "Agotado",
    inStock: "En Stock",
    onlyLeft: "Solo quedan {n} unidades",
    guarantee30Day: "Garantía de Reembolso de 30 Días",
    chooseSupply: "Elige tu suministro",
    choosePackSize: "Selecciona tu pack",
    orderSummary: "Resumen del pedido",
    subtotal: "Subtotal",
    shipping: "Envío",
    discount: "Descuento",
    total: "Total",
    youSave: "Ahorras {amount}",
    yourCart: "Tu Carrito",
    emptyCart: "Tu carrito está vacío",
    addToOrder: "Añadir a tu pedido",
    added: "Añadido",
    add: "Añadir",
    remove: "Eliminar",
    close: "Cerrar",
    buildYourBox: "Crea Tu Caja",
    itemsSelected: "{count} de {total} seleccionados",
    boxFull: "Tu caja está completa",
    addMoreToUnlock: "Añade {n} más para desbloquear {reward}",
    chooseAtLeast: "Elige al menos {n} artículos",
    unlockReward: "Desbloquear premio",
    unlocked: "Desbloqueado",
    locked: "Bloqueado",
    scratchToReveal: "Rasca para descubrir tu oferta",
    before: "Antes",
    after: "Después",
    compareSliderLabel: "Comparación antes y después",
  },
  de: {
    addToCart: "In den Warenkorb",
    addingToCart: "Wird hinzugefügt...",
    addedToCart: "Im Warenkorb",
    buyNow: "Jetzt Kaufen",
    checkout: "Zur Kasse",
    mostPopular: "Am Beliebtesten",
    bestValue: "Bestes Angebot",
    bestSeller: "Bestseller",
    savePct: "{pct}% sparen",
    saveAmount: "{amount} sparen",
    off: "{pct}% RABATT",
    free: "Gratis",
    freeGift: "Gratis-Geschenk",
    freeGiftIncluded: "+ Gratis-Geschenk inklusive",
    freeShipping: "Kostenloser Versand",
    freeShippingUnlocked: "Kostenloser Versand freigeschaltet",
    freeShippingRemaining: "Noch {amount} bis zum kostenlosen Versand",
    subscribeAndSave: "Abonnieren & Sparen",
    oneTimePurchase: "Einmaliger Kauf",
    deliverEveryDays: "Lieferung alle {n} Tage",
    deliveryFrequency: "Lieferintervall",
    every30Days: "Alle 30 Tage",
    every60Days: "Alle 60 Tage",
    every90Days: "Alle 90 Tage",
    cancelAnytime: "Jederzeit kündbar oder pausierbar",
    skipOrPauseAnytime: "Mit 1 Klick überspringen oder kündigen",
    perUnit: "{price} / Stück",
    perServing: "{price} / Portion",
    compareAtLabel: "Ursprünglicher Preis",
    quantity: "Menge",
    soldOut: "Ausverkauft",
    inStock: "Auf Lager",
    onlyLeft: "Nur noch {n} auf Lager",
    guarantee30Day: "30-Tage-Geld-zurück-Garantie",
    chooseSupply: "Vorrat wählen",
    choosePackSize: "Packungsgröße wählen",
    orderSummary: "Bestellübersicht",
    subtotal: "Zwischensumme",
    shipping: "Versand",
    discount: "Rabatt",
    total: "Gesamt",
    youSave: "Du sparst {amount}",
    yourCart: "Dein Warenkorb",
    emptyCart: "Dein Warenkorb ist leer",
    addToOrder: "Zur Bestellung hinzufügen",
    added: "Hinzugefügt",
    add: "Hinzufügen",
    remove: "Entfernen",
    close: "Schließen",
    buildYourBox: "Box zusammenstellen",
    itemsSelected: "{count} von {total} gewählt",
    boxFull: "Deine Box ist voll",
    addMoreToUnlock: "Noch {n} hinzufügen für {reward}",
    chooseAtLeast: "Mindestens {n} Artikel wählen",
    unlockReward: "Prämie freischalten",
    unlocked: "Freigeschaltet",
    locked: "Gesperrt",
    scratchToReveal: "Freirubbeln für dein Angebot",
    before: "Vorher",
    after: "Nachher",
    compareSliderLabel: "Vorher-Nachher-Vergleich",
  },
  fr: {
    addToCart: "Ajouter au Panier",
    addingToCart: "Ajout en cours...",
    addedToCart: "Ajouté au Panier",
    buyNow: "Acheter Maintenant",
    checkout: "Passer la Commande",
    mostPopular: "Plus Populaire",
    bestValue: "Meilleure Offre",
    bestSeller: "Best-Seller",
    savePct: "Économisez {pct}%",
    saveAmount: "Économisez {amount}",
    off: "-{pct}%",
    free: "Gratuit",
    freeGift: "Cadeau Offert",
    freeGiftIncluded: "+ Cadeau Offert Inclus",
    freeShipping: "Livraison Gratuite",
    freeShippingUnlocked: "Livraison Gratuite Débloquée",
    freeShippingRemaining: "Plus que {amount} pour la Livraison Gratuite",
    subscribeAndSave: "S'abonner & Économiser",
    oneTimePurchase: "Achat unique",
    deliverEveryDays: "Livraison tous les {n} jours",
    deliveryFrequency: "Fréquence de livraison",
    every30Days: "Tous les 30 jours",
    every60Days: "Tous les 60 jours",
    every90Days: "Tous les 90 jours",
    cancelAnytime: "Annulez ou mettez en pause à tout moment",
    skipOrPauseAnytime: "Sautez, modifiez ou annulez en 1 clic",
    perUnit: "{price} / unité",
    perServing: "{price} / portion",
    compareAtLabel: "Prix initial",
    quantity: "Quantité",
    soldOut: "Épuisé",
    inStock: "En Stock",
    onlyLeft: "Plus que {n} en stock",
    guarantee30Day: "Garantie Satisfait ou Remboursé 30 Jours",
    chooseSupply: "Choisissez votre cure",
    choosePackSize: "Choisissez votre format",
    orderSummary: "Récapitulatif",
    subtotal: "Sous-total",
    shipping: "Livraison",
    discount: "Réduction",
    total: "Total",
    youSave: "Vous économisez {amount}",
    yourCart: "Votre Panier",
    emptyCart: "Votre panier est vide",
    addToOrder: "Ajouter à votre commande",
    added: "Ajouté",
    add: "Ajouter",
    remove: "Retirer",
    close: "Fermer",
    buildYourBox: "Composez Votre Coffret",
    itemsSelected: "{count} sur {total} sélectionnés",
    boxFull: "Votre coffret est complet",
    addMoreToUnlock: "Ajoutez {n} article(s) pour débloquer {reward}",
    chooseAtLeast: "Choisissez au moins {n} articles",
    unlockReward: "Débloquer la récompense",
    unlocked: "Débloqué",
    locked: "Verrouillé",
    scratchToReveal: "Grattez pour révéler votre offre",
    before: "Avant",
    after: "Après",
    compareSliderLabel: "Comparaison avant et après",
  },
};

const FORMATTER_CACHE = new Map<string, Intl.NumberFormat>();

/** Resolves a short locale code or full BCP 47 tag to a SupportedLocale (defaults to "en"). */
export function resolveLocale(locale?: string): SupportedLocale {
  if (!locale) return "en";
  if (locale in LOCALES) return locale as SupportedLocale;
  const lower = locale.toLowerCase();
  if (lower.startsWith("pt")) return "pt-BR";
  if (lower.startsWith("es")) return "es";
  if (lower.startsWith("de")) return "de";
  if (lower.startsWith("fr")) return "fr";
  return "en";
}

/** Formats an integer amount in minor currency units (cents) using a cached Intl.NumberFormat. */
export function formatMoney(
  cents: number,
  locale: SupportedLocale | string = "en",
  currency?: string,
): string {
  const resolved = resolveLocale(locale);
  const meta = LOCALE_META[resolved];
  const bcp47 = locale.includes("-") ? locale : meta.bcp47;
  const curr = (currency ?? meta.currency).toUpperCase();
  const key = `${bcp47}|${curr}`;
  let formatter = FORMATTER_CACHE.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(bcp47, {
      style: "currency",
      currency: curr,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    FORMATTER_CACHE.set(key, formatter);
  }
  return formatter.format(cents / 100);
}

/** Computes whole-number savings percentage (0 when compareAt <= price). */
export function computeSavingsPercent(priceCents: number, compareAtCents?: number): number {
  if (!compareAtCents || compareAtCents <= priceCents || compareAtCents <= 0) return 0;
  return Math.round(((compareAtCents - priceCents) / compareAtCents) * 100);
}

/** Replaces `{key}` and `{{key}}` tokens inside a localized template string. */
export function interpolate(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{\{?(\w+)\}?\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  );
}

/** Returns a merged copy dictionary for a locale with optional consumer overrides. */
export function getCopy(
  locale: SupportedLocale | string = "en",
  overrides?: Partial<CommerceCopy>,
): CommerceCopy {
  const base = LOCALES[resolveLocale(locale)];
  return overrides ? { ...base, ...overrides } : base;
}
