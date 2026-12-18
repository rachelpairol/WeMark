"use client"

import Link from "next/link"
import { ArrowRight, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { whatsappLink } from "@/lib/whatsapp"

export function NotFoundContent() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Gift className="h-8 w-8 text-primary" />
      </div>
      <p className="mt-6 text-sm font-medium uppercase tracking-widest text-primary">404</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-foreground sm:text-5xl text-balance">
        {es ? "Esta página se nos perdió" : "We couldn't find this page"}
      </h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        {es
          ? "Puede que el enlace haya cambiado o que la página ya no exista. Te ayudamos a encontrar el regalo perfecto."
          : "The link may have changed or the page no longer exists. Let us help you find the perfect gift."}
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button asChild size="lg" className="gap-2">
          <Link href="/shop">
            {es ? "Ver la Tienda" : "Explore the Shop"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-transparent">
          <Link href="/">{es ? "Volver al inicio" : "Back to home"}</Link>
        </Button>
      </div>
      <a
        href={whatsappLink(es ? "¡Hola WeMark! Necesito ayuda con la web." : "Hi WeMark! I need help with the website.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
      >
        {es ? "¿Buscas algo en especial? Escríbenos por WhatsApp" : "Looking for something specific? Message us on WhatsApp"}
      </a>
    </div>
  )
}
