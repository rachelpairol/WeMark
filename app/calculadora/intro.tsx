"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"

export function CalculatorIntro() {
  const { locale } = useI18n()
  const es = locale === "es"
  return (
    <div className="bg-secondary/20 py-10 px-4 text-center">
      <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary">
        {es ? "Herramienta gratis" : "Free tool"}
      </span>
      <h1 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
        {es ? "¿Cuánto cobrar por tu trabajo?" : "How much should you charge?"}
      </h1>
      <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
        {es
          ? "Para quienes hacemos cuadros, tarjetas, cajas y recuerditos a mano. Pon tus materiales, tu tiempo y la ganancia que quieres, y te damos un precio sugerido. Sin registrarte."
          : "For makers of shadow boxes, cards, boxes and party favors. Enter your materials, your time and the profit you want, and get a suggested price. No sign-up."}
      </p>
    </div>
  )
}

export function CalculatorOutro() {
  const { locale } = useI18n()
  const es = locale === "es"
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 text-center">
      <p className="text-sm text-muted-foreground">
        {es ? "¿Prefieres que lo hagamos nosotras? " : "Rather have us make it? "}
        <Link href="/shop" className="font-semibold text-primary hover:underline">
          {es ? "Mira lo que hacemos" : "See what we make"}
        </Link>
      </p>
    </div>
  )
}
