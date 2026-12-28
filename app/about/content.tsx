"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Sparkles, Users } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function AboutContent() {
  const { t } = useI18n()
  return (
    <>
      {/* Hero */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl text-balance">
                {t("about.title")}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{t("about.p1")}</p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{t("about.p2")}</p>
            </div>
            <div className="flex-1 relative w-full max-w-md">
              <div className="relative aspect-square overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/Images/mom-shadow-box-roses.jpeg"
                  alt="WeMark handcrafted shadow box close-up"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
            {t("about.valuesTitle")}
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                {t("about.value1.title")}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{t("about.value1.desc")}</p>
            </div>
            <div className="text-center p-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                {t("about.value2.title")}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{t("about.value2.desc")}</p>
            </div>
            <div className="text-center p-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                {t("about.value3.title")}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{t("about.value3.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground text-balance">
            {t("about.ctaTitle")}
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {t("about.ctaDesc")}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link href="/shop">
                {t("about.shopNow")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">{t("about.contactUs")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
