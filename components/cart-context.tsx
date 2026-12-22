"use client"

import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react"
import { CartNotice } from "@/components/cart-notice"
import { useI18n } from "@/lib/i18n"
import { MAX_LINE_QUANTITY, type PricedConfig } from "@/lib/pricing"

export interface Product {
  id: string
  name: string
  nameEs?: string
  price: number
  image: string
  category: string
  description: string
  descriptionEs?: string
  // Options that determine the price of a configurator item; the server
  // recomputes the price from these (see lib/pricing.ts).
  config?: PricedConfig
}

export interface CartItem extends Product {
  quantity: number
  customization?: string
  photos?: string[]
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, customization?: string, photos?: string[]) => void
  removeFromCart: (id: string, customization?: string) => void
  updateQuantity: (id: string, quantity: number, customization?: string) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { locale } = useI18n()

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current)
  }, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem("wemark-cart")
      if (saved) setItems(JSON.parse(saved))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("wemark-cart", JSON.stringify(items))
    }
  }, [items, hydrated])

  const addToCart = (product: Product, customization?: string, photos?: string[]) => {
    setNotice(locale === "es" ? product.nameEs ?? product.name : product.name)
    if (noticeTimer.current) clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(null), 4000)
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.customization === customization)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.customization === customization
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_LINE_QUANTITY) }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1, customization, photos }]
    })
  }

  // A cart line is identified by id + customization: the same product with two
  // different personalizations is two separate lines.
  const removeFromCart = (id: string, customization?: string) => {
    setItems((prev) => prev.filter((item) => !(item.id === id && item.customization === customization)))
  }

  const updateQuantity = (id: string, quantity: number, customization?: string) => {
    if (quantity <= 0) {
      removeFromCart(id, customization)
      return
    }
    const capped = Math.min(quantity, MAX_LINE_QUANTITY)
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.customization === customization ? { ...item, quantity: capped } : item
      )
    )
  }

  const clearCart = () => {
    // Also wipe storage directly: on the success page this can run before the
    // provider has hydrated, and the saved cart would otherwise be restored.
    try {
      localStorage.removeItem("wemark-cart")
    } catch {}
    setItems([])
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
      <CartNotice name={notice} onClose={() => setNotice(null)} />
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
