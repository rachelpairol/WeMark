"use client"

import Link from "next/link"
import { ArrowRight, Coffee, Frame, Gift, Mail, Package, Sticker } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

const servicesList = [
  { icon: Frame,   id: "shadow-boxes",      nameEn: "Shadow Box Frames",          nameEs: "Cuadros Shadow Box" },
  { icon: Coffee,  id: "surprise-gifts",    nameEn: "Surprise Breakfasts",        nameEs: "Desayunos Sorpresa" },
  { icon: Mail,    id: "cards-invitations", nameEn: "Cards & Invitations",        nameEs: "Tarjetas e Invitaciones" },
  { icon: Gift,    id: "event-favors",      nameEn: "Event Favors",               nameEs: "Recuerditos para Eventos" },
  { icon: Package, id: "gift-boxes",        nameEn: "Boxes & Envelopes",          nameEs: "Cajas y Sobres" },
  { icon: Sticker, id: "business",          nameEn: "For Your Business",          nameEs: "Para Tu Negocio" },
]

export function ServicesTeaser() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary">
              {es ? "Papelería Creativa" : "Creative Stationery"}
            </span>
            <h2 className="mt-5 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl leading-tight">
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
              {es ? "Ver todos los servicios" : "View all services"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {servicesList.map(({ icon: Icon, id, nameEn, nameEs }) => (
            <Link
              key={id}
              href={`/shop#${id}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground leading-tight">
                {es ? nameEs : nameEn}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
