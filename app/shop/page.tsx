"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuoteDialog } from "@/components/quote-dialog"
import { ServiceImage } from "@/components/service-image"
import { Button } from "@/components/ui/button"
import { services, type Service } from "@/lib/services"
import { categoryGroups, categoryOrder, shadowBoxCategory, type CategoryEntry } from "@/lib/categories"
import { useI18n } from "@/lib/i18n"
import { whatsappLink } from "@/lib/whatsapp"
import { Heart, MessageCircle } from "lucide-react"

const CONFIGURATOR_PRICE_FROM: Record<string, number> = {
  "custom-tshirts": 30,
  "surprise-gifts": 60,
}

const CARD_CLASS =
  "group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-1.5">
      {items.map((detail, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
          <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          {detail}
        </li>
      ))}
    </ul>
  )
}

function CategoryCard({
  entry,
  es,
  onQuote,
}: {
  entry: CategoryEntry
  es: boolean
  onQuote: (service: Service) => void
}) {
  if (entry.kind === "catalog") {
    const name = es ? shadowBoxCategory.nameEs : shadowBoxCategory.name
    return (
      <div id={entry.id} className={`${CARD_CLASS} border-primary/30`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary/20">
          <ServiceImage src={shadowBoxCategory.image} alt={name} es={es} />
          <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            {es ? "Precio fijo" : "Fixed price"}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-xl font-bold text-foreground">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {es ? shadowBoxCategory.descriptionEs : shadowBoxCategory.description}
          </p>
          <DetailList
            items={
              es
                ? ["Rosas de papel artesanales", "Cumpleaños, Baby Shower, San Valentín y más", `Desde $${shadowBoxCategory.priceFrom} USD`, "Empaque de regalo incluido"]
                : ["Handcrafted paper roses", "Birthday, Baby Shower, Valentine's & more", `Starting at $${shadowBoxCategory.priceFrom} USD`, "Gift packaging included"]
            }
          />
          <div className="mt-auto pt-6">
            <Button asChild className="w-full">
              <Link href="/shop/shadow-boxes">{es ? "Ver colección" : "View collection"}</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const service = services.find((s) => s.id === entry.serviceId)
  if (!service) return null
  const name = es ? service.nameEs : service.name
  const isConfigurator = entry.kind === "configurator"
  const priceFrom = CONFIGURATOR_PRICE_FROM[entry.id]
  const waMessage = es
    ? `¡Hola WeMark! Me interesa: ${service.nameEs}. ¿Me pueden dar más información?`
    : `Hi WeMark! I'm interested in: ${service.name}. Could you give me more information?`

  return (
    <div id={entry.id} className={`${CARD_CLASS} ${isConfigurator ? "border-primary/30" : "border-border"}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/20">
        <ServiceImage src={service.image} alt={name} es={es} illustrative={service.illustrative} />
        {isConfigurator && priceFrom && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            {es ? `Desde $${priceFrom}` : `From $${priceFrom}`}
          </span>
        )}
        {!isConfigurator && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
            {es ? "A tu medida" : "Made to order"}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-foreground">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {es ? service.descriptionEs : service.description}
        </p>
        <DetailList items={es ? service.detailsEs : service.details} />

        <div className="mt-auto space-y-2 pt-6">
          {isConfigurator ? (
            <Button asChild className="w-full">
              <Link href={`/customize/${entry.id}`}>{es ? "Personalizar" : "Customize"}</Link>
            </Button>
          ) : (
            <Button className="w-full" onClick={() => onQuote(service)}>
              {es ? "Solicitar cotización" : "Request a quote"}
            </Button>
          )}
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-[#25D366]/40 text-sm font-semibold text-[#1a9e4b] transition hover:bg-[#25D366]/10"
          >
            <MessageCircle className="h-4 w-4" />
            {es ? "Preguntar por WhatsApp" : "Ask on WhatsApp"}
          </a>
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  const { locale } = useI18n()
  const es = locale === "es"
  const [selected, setSelected] = useState<Service | null>(null)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-secondary/20 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary">
              {es ? "Nuestra Tienda" : "Our Shop"}
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              {es ? "Creamos lo que imaginas" : "We create what you imagine"}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {es
                ? "Cuadros, desayunos sorpresa, tarjetas, recuerditos para eventos, cajas y sobres — todo hecho a mano con papelería creativa. Personaliza y compra al instante, o pide tu cotización."
                : "Frames, surprise breakfasts, cards, event favors, boxes and envelopes — all handmade with creative stationery. Customize and buy instantly, or request a quote."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categoryGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-primary/30 bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                >
                  {es ? group.titleEs : group.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Category groups */}
        {categoryGroups.map((group, index) => (
          <section
            key={group.id}
            id={group.id}
            className={`scroll-mt-20 py-16 lg:py-20 ${index % 2 === 1 ? "bg-secondary/20" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 max-w-2xl">
                <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                  {es ? group.titleEs : group.title}
                </h2>
                <p className="mt-3 text-muted-foreground">{es ? group.subtitleEs : group.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {categoryOrder
                  .filter((entry) => entry.group === group.id)
                  .map((entry) => (
                    <CategoryCard key={entry.id} entry={entry} es={es} onQuote={setSelected} />
                  ))}
              </div>
            </div>
          </section>
        ))}

        {/* Bottom CTA */}
        <section className="border-t border-primary/10 bg-primary/5 py-16">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              {es ? "¿No ves lo que buscas?" : "Don't see what you're looking for?"}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {es
                ? "Si se puede hacer con papel, vinyl y mucho cariño, lo hacemos. Cuéntanos tu idea."
                : "If it can be made with paper, vinyl and lots of love, we can make it. Tell us your idea."}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink(es ? "¡Hola WeMark! Tengo una idea para un regalo personalizado:" : "Hi WeMark! I have an idea for a personalized gift:")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                {es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
              </a>
              <a
                href="https://www.instagram.com/we_mark26"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-primary/30 bg-transparent px-6 text-sm font-semibold text-primary transition hover:bg-primary/10"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <QuoteDialog service={selected} open={!!selected} onClose={() => setSelected(null)} locale={locale} />
    </div>
  )
}
