"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { products } from "@/lib/products"

type Title = { en: string; es: string }

// Browser-tab titles per page, so the tab matches the language the visitor picked.
const titles: Record<string, Title> = {
  "/": { en: "WeMark | Personalized Gifts & Creative Stationery", es: "WeMark | Regalos personalizados y papelería creativa" },
  "/shop": { en: "Shop | WeMark", es: "Tienda | WeMark" },
  "/shop/shadow-boxes": { en: "Shadow Boxes | WeMark", es: "Cuadros Shadow Box | WeMark" },
  "/about": { en: "About us | WeMark", es: "Nosotros | WeMark" },
  "/contact": { en: "Contact | WeMark", es: "Contacto | WeMark" },
  "/materiales": { en: "My craft supplies | WeMark", es: "Mis materiales para manualidades | WeMark" },
  "/calculadora": { en: "WeCraftly: pricing calculator for crafts | WeMark", es: "WeCraftly: calculadora de precios para manualidades | WeMark" },
  "/cart": { en: "Cart | WeMark", es: "Carrito | WeMark" },
  "/checkout": { en: "Checkout | WeMark", es: "Pago | WeMark" },
  "/success": { en: "Order confirmed | WeMark", es: "Pedido confirmado | WeMark" },
  "/customize/shadow-boxes": { en: "Customize your shadow box | WeMark", es: "Personaliza tu cuadro | WeMark" },
  "/customize/custom-tshirts": { en: "Customize your t-shirt | WeMark", es: "Personaliza tu camiseta | WeMark" },
  "/customize/surprise-gifts": { en: "Surprise breakfasts & gifts | WeMark", es: "Desayunos y regalos sorpresa | WeMark" },
  "/customize/business-cards": { en: "Create your business cards | WeMark", es: "Crea tus tarjetas de presentación | WeMark" },
}

function titleFor(pathname: string): Title | null {
  if (titles[pathname]) return titles[pathname]
  const product = pathname.startsWith("/product/") && products.find((p) => p.id === pathname.split("/")[2])
  if (product) return { en: `${product.name} | WeMark`, es: `${product.nameEs ?? product.name} | WeMark` }
  return null
}

export function DocumentTitle() {
  const pathname = usePathname()
  const { locale } = useI18n()

  useEffect(() => {
    if (pathname.startsWith("/admin")) return
    const title = titleFor(pathname)
    if (!title) return
    const want = locale === "es" ? title.es : title.en
    const apply = () => {
      if (document.title !== want) document.title = want
    }
    apply()
    // Next.js writes the page's own title after navigation; put ours back when it does.
    const el = document.querySelector("title")
    const observer = el ? new MutationObserver(apply) : null
    if (el && observer) observer.observe(el, { childList: true, characterData: true, subtree: true })
    const timer = window.setTimeout(apply, 300)
    return () => {
      observer?.disconnect()
      window.clearTimeout(timer)
    }
  }, [pathname, locale])

  return null
}
