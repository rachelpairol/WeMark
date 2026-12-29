"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuoteDialog } from "@/components/quote-dialog"
import { ServiceImage } from "@/components/service-image"
import { Button } from "@/components/ui/button"
import { services, type Service } from "@/lib/services"
import { categoryGroups, categoryOrder, shadowBoxCategory, type CategoryEntry, type CategoryGroup } from "@/lib/categories"
import { useI18n } from "@/lib/i18n"
import { SURPRISE_GIFT_BASE_PRICE, TSHIRT_PRICE } from "@/lib/pricing"
import { whatsappLink } from "@/lib/whatsapp"
import { Heart, MessageCircle } from "lucide-react"

const CONFIGURATOR_PRICE_FROM: Record<string, number> = {
  "custom-tshirts": TSHIRT_PRICE,
  "surprise-gifts": SURPRISE_GIFT_BASE_PRICE,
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

/** Everything a category needs to render, whether it is the shadow box catalog or a service. */
interface CategoryView {
  id: string
  name: string
  description: string
  details: string[]
  image?: string
  gallery: string[]
  illustrative?: boolean
  badge?: { text: string; strong: boolean }
  primary: { label: string; href?: string; onClick?: () => void }
  whatsapp?: string
}

function categoryView(entry: CategoryEntry, es: boolean, onQuote: (service: Service) => void): CategoryView | null {
  if (entry.kind === "catalog") {
    return {
      id: entry.id,
      name: es ? shadowBoxCategory.nameEs : shadowBoxCategory.name,
      description: es ? shadowBoxCategory.descriptionEs : shadowBoxCategory.description,
      details: es
        ? ["Rosas de papel artesanales", "Cumpleaños, Baby Shower, San Valentín y más", `Desde $${shadowBoxCategory.priceFrom} USD`, "Empaque de regalo incluido"]
        : ["Handcrafted paper roses", "Birthday, Baby Shower, Valentine's & more", `Starting at $${shadowBoxCategory.priceFrom} USD`, "Gift packaging included"],
      image: shadowBoxCategory.image,
      gallery: shadowBoxCategory.gallery,
      badge: { text: es ? "Precio fijo" : "Fixed price", strong: true },
      primary: { label: es ? "Ver colección" : "View collection", href: "/shop/shadow-boxes" },
    }
  }

  const service = services.find((s) => s.id === entry.serviceId)
  if (!service) return null
  const isConfigurator = entry.kind === "configurator"
  const priceFrom = CONFIGURATOR_PRICE_FROM[entry.id]
  return {
    id: entry.id,
    name: es ? service.nameEs : service.name,
    description: es ? service.descriptionEs : service.description,
    details: es ? service.detailsEs : service.details,
    image: service.image,
    gallery: service.gallery ?? [],
    illustrative: service.illustrative,
    badge: isConfigurator
      ? priceFrom
        ? { text: es ? `Desde $${priceFrom}` : `From $${priceFrom}`, strong: true }
        : undefined
      : { text: es ? "A tu medida" : "Made to order", strong: false },
    primary: isConfigurator
      ? { label: es ? "Personalizar" : "Customize", href: `/customize/${entry.id}` }
      : { label: es ? "Solicitar cotización" : "Request a quote", onClick: () => onQuote(service) },
    whatsapp: es
      ? `¡Hola WeMark! Me interesa: ${service.nameEs}. ¿Me pueden dar más información?`
      : `Hi WeMark! I'm interested in: ${service.name}. Could you give me more information?`,
  }
}

function Badge({ badge }: { badge: NonNullable<CategoryView["badge"]> }) {
  return (
    <span
      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
        badge.strong ? "bg-primary text-white" : "bg-white/90 text-foreground"
      }`}
    >
      {badge.text}
    </span>
  )
}

function Actions({ view, es }: { view: CategoryView; es: boolean }) {
  return (
    <div className="space-y-2">
      {view.primary.href ? (
        <Button asChild className="w-full">
          <Link href={view.primary.href}>{view.primary.label}</Link>
        </Button>
      ) : (
        <Button className="w-full" onClick={view.primary.onClick}>
          {view.primary.label}
        </Button>
      )}
      {view.whatsapp && (
        <a
          href={whatsappLink(view.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-[#25D366]/40 text-sm font-semibold text-[#1a9e4b] transition hover:bg-[#25D366]/10"
        >
          <MessageCircle className="h-4 w-4" />
          {es ? "Preguntar por WhatsApp" : "Ask on WhatsApp"}
        </a>
      )}
    </div>
  )
}

/** Main photo plus clickable thumbnails (when the category has more than one photo). */
function PhotoGallery({
  view,
  es,
  frameClass,
  thumbsClass,
}: {
  view: CategoryView
  es: boolean
  frameClass: string
  thumbsClass: string
}) {
  const photos = view.image ? [view.image, ...view.gallery] : []
  const [current, setCurrent] = useState(0)

  return (
    <>
      <div className={`group relative aspect-[4/3] overflow-hidden bg-secondary/20 ${frameClass}`}>
        <ServiceImage src={photos[current]} alt={view.name} es={es} illustrative={view.illustrative} />
        {view.badge && <Badge badge={view.badge} />}
      </div>
      {photos.length > 1 && (
        <div className={`grid ${photos.length > 10 ? "grid-cols-6 gap-1.5" : photos.length > 8 ? "grid-cols-5 gap-1.5" : photos.length > 6 ? "grid-cols-4 gap-2" : photos.length > 5 ? "grid-cols-6 gap-1.5" : photos.length > 4 ? "grid-cols-5 gap-2" : "grid-cols-4 gap-3"} ${thumbsClass}`}>
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={es ? `Ver foto ${i + 1}` : `Show photo ${i + 1}`}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition ${
                i === current ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 1024px) 25vw, 140px" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}

/** A gift category as its own section: photo gallery on one side, details on the other. */
function CategorySection({ view, es, index }: { view: CategoryView; es: boolean; index: number }) {
  const reverse = index % 2 === 1

  return (
    <section id={view.id} className={`scroll-mt-20 py-16 lg:py-20 ${reverse ? "bg-secondary/20" : ""}`}>
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className={reverse ? "lg:order-2" : ""}>
          <PhotoGallery view={view} es={es} frameClass="rounded-2xl shadow-lg" thumbsClass="mt-3" />
        </div>

        <div>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">{view.name}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{view.description}</p>
          <DetailList items={view.details} />
          <div className="mt-8 max-w-sm">
            <Actions view={view} es={es} />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/** Compact card, used for the business categories. */
function CategoryCard({ view, es }: { view: CategoryView; es: boolean }) {
  return (
    <div id={view.id} className={`${CARD_CLASS} ${view.badge?.strong ? "border-primary/30" : "border-border"}`}>
      <PhotoGallery view={view} es={es} frameClass="" thumbsClass="px-6 pt-4" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-foreground">{view.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{view.description}</p>
        <DetailList items={view.details} />
        <div className="mt-auto pt-6">
          <Actions view={view} es={es} />
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  const { locale } = useI18n()
  const es = locale === "es"
  const [selected, setSelected] = useState<Service | null>(null)

  const viewsFor = (group: CategoryGroup) =>
    categoryOrder
      .filter((entry) => entry.group === group)
      .map((entry) => categoryView(entry, es, setSelected))
      .filter((view): view is CategoryView => view !== null)
  const giftViews = viewsFor("gifts")
  const businessViews = viewsFor("business")
  const business = categoryGroups.find((g) => g.id === "business")!
  const chips = [
    ...giftViews.map((v) => ({ id: v.id, label: v.name })),
    { id: business.id, label: es ? business.titleEs : business.title },
  ]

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
              {chips.map((chip) => (
                <a
                  key={chip.id}
                  href={`#${chip.id}`}
                  className="rounded-full border border-primary/30 bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                >
                  {chip.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* One section per gift category */}
        {giftViews.map((view, index) => (
          <CategorySection key={view.id} view={view} es={es} index={index} />
        ))}

        {/* Business categories, as cards */}
        <section
          id={business.id}
          className={`scroll-mt-20 py-16 lg:py-20 ${giftViews.length % 2 === 1 ? "bg-secondary/20" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                {es ? business.titleEs : business.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{es ? business.subtitleEs : business.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {businessViews.map((view) => (
                <CategoryCard key={view.id} view={view} es={es} />
              ))}
            </div>
          </div>
        </section>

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
