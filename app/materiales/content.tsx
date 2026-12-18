"use client"

import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { AMAZON_TAG, amazonUrl, materialGroups } from "@/lib/materials"

export function MaterialsContent() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <>
      <div className="bg-secondary/20 px-4 py-10 text-center">
        <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary">
          {es ? "Para quienes hacen manualidades" : "For makers"}
        </span>
        <h1 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
          {es ? "Mis materiales" : "My materials"}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          {es
            ? "Lo que usamos todos los días para hacer los cuadros, tarjetas, camisetas y regalos sorpresa. Las fotos son de nuestro taller."
            : "What we use every day to make our shadow boxes, cards, t-shirts and surprise gifts. The photos are from our workshop."}
        </p>
        <nav className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2" aria-label={es ? "Secciones" : "Sections"}>
          {materialGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {es ? g.titleEs : g.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {materialGroups.map((g, index) => (
          <section
            key={g.id}
            id={g.id}
            className="grid scroll-mt-20 items-start gap-8 lg:grid-cols-2 lg:gap-12"
          >
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary/20 shadow-lg ${index % 2 ? "lg:order-2" : ""}`}>
              <Image
                src={g.image}
                alt={es ? g.titleEs : g.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">{es ? g.titleEs : g.title}</h2>
              <p className="mt-2 text-muted-foreground">{es ? g.introEs : g.intro}</p>
              <ul className="mt-6 space-y-3">
                {g.items.map((item) => (
                  <li key={item.search}>
                    <a
                      href={amazonUrl(item)}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
                    >
                      <span>
                        <span className="block font-semibold text-foreground">{es ? item.nameEs : item.name}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{es ? item.noteEs : item.note}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary">
                        {es ? "Ver en Amazon" : "See on Amazon"}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="mx-auto max-w-3xl space-y-4 px-4 pb-16 text-center">
        <p className="text-sm text-muted-foreground">
          {es ? "¿Ya tienes tus materiales? Calcula cuánto cobrar con nuestra " : "Got your materials? Work out what to charge with our "}
          <Link href="/calculadora" className="font-semibold text-primary hover:underline">
            {es ? "calculadora de precios gratis" : "free pricing calculator"}
          </Link>
          {es ? ", o " : ", or "}
          <Link href="/shop" className="font-semibold text-primary hover:underline">
            {es ? "mira lo que hacemos" : "see what we make"}
          </Link>
          .
        </p>
        <p className="text-xs text-muted-foreground/80">
          {AMAZON_TAG
            ? es
              ? "Como Afiliada de Amazon, gano con las compras que califican. Comprar con estos enlaces no te cuesta más."
              : "As an Amazon Associate I earn from qualifying purchases. Buying through these links costs you nothing extra."
            : es
              ? "Los enlaces llevan a una búsqueda en Amazon. No recibimos comisión por ellos."
              : "Links open an Amazon search. We don't earn a commission from them."}
        </p>
      </div>
    </>
  )
}
