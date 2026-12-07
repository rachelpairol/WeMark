"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Check, Package, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-context"
import { useI18n } from "@/lib/i18n"

export function SuccessContent() {
  const { clearCart } = useCart()
  const { locale } = useI18n()
  const es = locale === "es"
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")

  useEffect(() => {
    if (sessionId) {
      clearCart()
    }
  }, [sessionId]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!sessionId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-muted-foreground">{es ? "No se encontró ningún pedido." : "No order found."}</p>
        <Button asChild className="mt-4">
          <Link href="/shop">{es ? "Volver a la Tienda" : "Back to Shop"}</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-16 text-center">
      <div className="flex justify-center mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-10 w-10 text-primary" />
        </div>
      </div>

      <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
        {es ? "¡Pedido Confirmado!" : "Order Confirmed!"}
      </h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        {es
          ? "Gracias por tu pedido. Recibimos tu pago y comenzaremos a preparar tu pedido personalizado de inmediato."
          : "Thank you for your order. We've received your payment and will begin crafting your personalized order right away."}
      </p>
      <p className="mt-3 text-sm text-muted-foreground bg-secondary/40 rounded-lg px-4 py-2">
        {es ? (
          <>
            📧 Revisa tu correo para ver la confirmación. Si no la ves, busca en tu carpeta de <strong>spam</strong> y márcala como &ldquo;No es spam&rdquo;.
          </>
        ) : (
          <>
            📧 Check your email for a confirmation. If you don&apos;t see it, check your <strong>spam folder</strong> and mark it as &ldquo;Not spam&rdquo;.
          </>
        )}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 text-left">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">{es ? "Confirmación" : "Confirmation"}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {es ? "Enviamos un recibo a tu correo." : "A receipt has been sent to your email."}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">{es ? "Envío" : "Shipping"}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {es ? "Tu pedido se envía en 3–5 días hábiles." : "Your order ships within 3–5 business days."}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild size="lg">
          <Link href="/shop">{es ? "Seguir Comprando" : "Continue Shopping"}</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/">{es ? "Volver al Inicio" : "Back to Home"}</Link>
        </Button>
      </div>
    </div>
  )
}
