"use client"

import Link from "next/link"
import { ArrowUpRight, Boxes, Calculator, FileText, Receipt, ShieldCheck, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export const WECRAFTLY_URL = "https://wecraftly.pages.dev"

const features = [
  {
    icon: Receipt,
    en: ["Purchases from a photo", "Snap the receipt or the product; it works out what each piece costs, tax and shipping included."],
    es: ["Compras desde una foto", "Toma foto del recibo o del producto y calcula lo que cuesta cada pieza, con impuestos y envío."],
  },
  {
    icon: Calculator,
    en: ["The right price", "Materials, waste, your time, expenses and profit: a price you can stand behind."],
    es: ["El precio justo", "Materiales, desperdicio, tu tiempo, gastos y ganancia: un precio que puedes defender."],
  },
  {
    icon: Boxes,
    en: ["Stock that keeps up", "Materials go down when you finish a job, with a warning before you run out."],
    es: ["Inventario al día", "Los materiales bajan cuando terminas un trabajo, y te avisa antes de que se acaben."],
  },
  {
    icon: FileText,
    en: ["Invoices in PDF", "Send them by WhatsApp or email in seconds."],
    es: ["Facturas en PDF", "Envíalas por WhatsApp o correo en segundos."],
  },
  {
    icon: Smartphone,
    en: ["Install it from a link", "Works on iPhone, iPad and Android, no app store needed, even offline."],
    es: ["Se instala desde un enlace", "Funciona en iPhone, iPad y Android, sin tienda de apps y hasta sin internet."],
  },
  {
    icon: ShieldCheck,
    en: ["Private and free", "Your data stays on your phone. No account, no fees."],
    es: ["Privada y gratis", "Tus datos se quedan en tu teléfono. Sin cuenta y sin costo."],
  },
]

export function WeCraftlyPromo() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <>
      <section className="bg-secondary/20 px-4 py-14 text-center sm:py-20">
        <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl text-balance">
          {es ? "¿Cuánto cobrar por tu trabajo?" : "How much should you charge?"}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
          {es
            ? "Para quienes hacemos cuadros, tarjetas, cajas y recuerditos a mano, creamos WeCraftly: tus compras, tu inventario y el precio de cada trabajo en una sola app, en español y gratis."
            : "For makers of shadow boxes, cards, boxes and party favors, we built WeCraftly: your purchases, your stock and the price of every job in one app, free and bilingual."}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2 text-base font-semibold">
            <a href={WECRAFTLY_URL} target="_blank" rel="noopener">
              {es ? "Abrir WeCraftly" : "Open WeCraftly"}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {es ? "Se abre en una pestaña nueva. Sin registrarte." : "Opens in a new tab. No sign-up."}
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, en, es: esText }) => {
            const [title, body] = es ? esText : en
            return (
              <li key={en[0]} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <h2 className="font-semibold text-foreground">{title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="mx-auto max-w-3xl px-4 pb-16 text-center">
        <p className="text-sm text-muted-foreground">
          {es ? "¿Buscas materiales? Mira " : "Looking for supplies? See "}
          <Link href="/materiales" className="font-semibold text-primary hover:underline">
            {es ? "lo que usamos" : "what we use"}
          </Link>
          {es ? ". ¿Prefieres que lo hagamos nosotras? " : ". Rather have us make it? "}
          <Link href="/shop" className="font-semibold text-primary hover:underline">
            {es ? "Mira lo que hacemos" : "See what we make"}
          </Link>
          .
        </p>
      </div>
    </>
  )
}
