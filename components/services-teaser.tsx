"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { shadowBoxCategory } from "@/lib/categories"
import { services } from "@/lib/services"

const service = (id: string) => services.find((s) => s.id === id)!

// One real photo per category, straight from the catalog data.
const tiles = [
  { id: "shadow-boxes", nameEn: shadowBoxCategory.name, nameEs: shadowBoxCategory.nameEs, image: shadowBoxCategory.image },
  ...["surprise-gifts", "cards-invitations", "event-favors", "gift-boxes"].map((id) => {
    const s = service(id)
    return { id, nameEn: s.name, nameEs: s.nameEs, image: s.image }
  }),
  { id: "business", nameEn: "For Your Business", nameEs: "Para Tu Negocio", image: service("business-cards").image },
]

export function ServicesTeaser() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl leading-tight">
              {es ? "Todo lo que se puede hacer con papel" : "Everything that can be made with paper"}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed sm:text-lg">
              {es
                ? "Cuadros con rosas de papel, desayunos sorpresa, tarjetas, recuerditos para tus eventos, cajas y sobres personalizados. Cuéntanos tu idea y la hacemos realidad."
                : "Paper-rose frames, surprise breakfasts, cards, favors for your events, personalized boxes and envelopes. Tell us your idea and we'll make it real."}
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 border-primary/30 font-semibold hover:bg-primary/10 hover:text-primary shrink-0">
            <Link href="/shop">
              {es ? "Ver toda la tienda" : "See the whole shop"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map(({ id, nameEn, nameEs, image }) => (
            <Link
              key={id}
              href={`/shop#${id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary/20">
                <Image
                  src={image ?? "/placeholder.svg"}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                />
              </div>
              <span className="block px-3 py-3 text-center text-sm font-medium leading-tight text-foreground">
                {es ? nameEs : nameEn}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
