"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { useI18n } from "@/lib/i18n"

/** Small confirmation shown for a few seconds after something is added to the cart. */
export function CartNotice({ name, onClose }: { name: string | null; onClose: () => void }) {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
      {name && (
        <div className="wm-fade-up pointer-events-auto flex max-w-md items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-xl">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Check className="h-4 w-4" aria-hidden />
          </span>
          <p className="text-sm text-foreground">
            <span className="font-semibold">{es ? "Agregado al carrito: " : "Added to cart: "}</span>
            {name}
          </p>
          <Link
            href="/cart"
            onClick={onClose}
            className="ml-auto shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-primary hover:bg-primary/10"
          >
            {es ? "Ver carrito" : "View cart"}
          </Link>
        </div>
      )}
    </div>
  )
}
