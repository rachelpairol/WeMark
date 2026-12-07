// Single source of truth for prices. The configurators import these values to
// show prices, and /api/checkout uses priceCartItem() to recompute every line
// on the server — the price sent by the browser is never trusted.

import { products } from "@/lib/products"
import {
  CARD_STYLES,
  PRINTING_SIDES,
  QUANTITIES,
  getBusinessCardPrice,
  type CardStyleId,
  type DesignOption,
  type OrderType,
  type PrintingSidesId,
  type Quantity,
} from "@/lib/business-card-config"

// ── Shadow box ──────────────────────────────────────────────────────────
export const SHADOW_BOX_BASE_PRICE = 50
export const SHADOW_BOX_LIGHTS_PRICE = 15
export const SHADOW_BOX_PHOTOS_FEW_PRICE = 10 // 1–5 photos
export const SHADOW_BOX_PHOTOS_MANY_PRICE = 15 // 6–15 photos
export const SHADOW_BOX_MAX_PHOTOS = 15

export function getShadowBoxPrice(lights: boolean, photoCount: number) {
  const photos =
    photoCount <= 0 ? 0 : photoCount <= 5 ? SHADOW_BOX_PHOTOS_FEW_PRICE : SHADOW_BOX_PHOTOS_MANY_PRICE
  return SHADOW_BOX_BASE_PRICE + (lights ? SHADOW_BOX_LIGHTS_PRICE : 0) + photos
}

// ── T-shirt ─────────────────────────────────────────────────────────────
export const TSHIRT_PRICE = 30

// ── Surprise gift ───────────────────────────────────────────────────────
export const SURPRISE_GIFT_BASE_PRICE = 60
export const SURPRISE_GIFT_PLUSH_ADDON = 10
export const SURPRISE_GIFT_BREAKFAST_ADDON = 20

export function getSurpriseGiftPrice(plush: boolean, breakfast: boolean) {
  return (
    SURPRISE_GIFT_BASE_PRICE +
    (plush ? SURPRISE_GIFT_PLUSH_ADDON : 0) +
    (breakfast ? SURPRISE_GIFT_BREAKFAST_ADDON : 0)
  )
}

// ── Priced configuration stored on each configurator cart item ─────────
export type PricedConfig =
  | { kind: "shadow-box"; lights: boolean; photoCount: number }
  | { kind: "tshirt" }
  | { kind: "surprise-gift"; plush: boolean; breakfast: boolean }
  | {
      kind: "business-cards"
      orderType: OrderType
      quantity: Quantity
      cardStyle: CardStyleId
      printingSides: PrintingSidesId
      designOption?: DesignOption
    }

export const MAX_LINE_QUANTITY = 20

/**
 * Returns the server-trusted unit price of a cart line, or null when the line
 * can't be priced (unknown product, malformed options, or a combination that
 * has no price yet and needs a quote).
 */
export function priceCartItem(item: { id?: unknown; config?: unknown }): number | null {
  const config = item.config as Partial<PricedConfig> | undefined

  if (!config || typeof config !== "object") {
    const product = products.find((p) => p.id === item.id)
    return product ? product.price : null
  }

  switch (config.kind) {
    case "shadow-box": {
      const c = config as Partial<Extract<PricedConfig, { kind: "shadow-box" }>>
      const photoCount = c.photoCount
      if (typeof c.lights !== "boolean") return null
      if (typeof photoCount !== "number" || !Number.isInteger(photoCount)) return null
      if (photoCount < 0 || photoCount > SHADOW_BOX_MAX_PHOTOS) return null
      return getShadowBoxPrice(c.lights, photoCount)
    }
    case "tshirt":
      return TSHIRT_PRICE
    case "surprise-gift": {
      const c = config as Partial<Extract<PricedConfig, { kind: "surprise-gift" }>>
      if (typeof c.plush !== "boolean" || typeof c.breakfast !== "boolean") return null
      return getSurpriseGiftPrice(c.plush, c.breakfast)
    }
    case "business-cards": {
      const c = config as Partial<Extract<PricedConfig, { kind: "business-cards" }>>
      if (c.orderType !== "new" && c.orderType !== "reprint") return null
      if (!QUANTITIES.includes(c.quantity as Quantity)) return null
      if (!CARD_STYLES.some((s) => s.id === c.cardStyle)) return null
      if (!PRINTING_SIDES.some((p) => p.id === c.printingSides)) return null
      if (c.orderType === "new" && c.designOption !== "own" && c.designOption !== "wemark") return null
      return getBusinessCardPrice({
        orderType: c.orderType,
        quantity: c.quantity as Quantity,
        cardStyle: c.cardStyle as CardStyleId,
        printingSides: c.printingSides as PrintingSidesId,
        designOption: c.designOption,
      }).total
    }
    default:
      return null
  }
}
