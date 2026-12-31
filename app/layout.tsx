import React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"

import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { I18nProvider } from "@/lib/i18n"
import { PhotosProvider } from "@/lib/photos-context"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { SITE_URL } from "@/lib/site"
import { DocumentTitle } from "@/components/document-title"

// Fonts are bundled with the site (Latin variable files from Google Fonts, weights 400–700)
// so builds never depend on downloading them from Google.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  weight: "400 700",
  variable: "--font-serif",
  display: "swap",
})

const nunito = localFont({
  src: "./fonts/nunito.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
})

const description =
  "Regalos personalizados hechos a mano en el sur de Florida: cuadros con rosas de papel, desayunos sorpresa, tarjetas, recuerditos, cajas y sobres. Handmade personalized gifts."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WeMark | Personalized Gifts & Creative Stationery",
  description,
  openGraph: {
    type: "website",
    siteName: "WeMark",
    title: "WeMark | Regalos personalizados hechos a mano",
    description,
    locale: "es_US",
    alternateLocale: "en_US",
  },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JS can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${cormorant.variable} ${nunito.variable} font-sans antialiased`}>
        <I18nProvider>
          <DocumentTitle />
          <CartProvider>
            <PhotosProvider>
              {children}
              <WhatsAppButton />
            </PhotosProvider>
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
