"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export default function NotFound() {
  const { locale } = useI18n()
  const es = locale === "es"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-serif text-7xl font-bold text-blush">404</p>
        <h1 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
          {es ? "Esta página no existe" : "This page doesn't exist"}
        </h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          {es
            ? "Puede que el enlace esté mal escrito o que la página se haya movido."
            : "The link may be mistyped, or the page may have moved."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link href="/shop">
              {es ? "Ver los regalos" : "See the gifts"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">{es ? "Ir al inicio" : "Go home"}</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
