import React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Nunito } from "next/font/google"

import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { I18nProvider } from "@/lib/i18n"
import { PhotosProvider } from "@/lib/photos-context"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
})

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WeMark | Personalized Handmade Gifts in Miami",
    template: "%s | WeMark",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "personalized gifts Miami",
    "shadow box paper roses",
    "surprise breakfast Miami",
    "regalos personalizados Miami",
    "desayunos sorpresa Miami",
    "cuadros con rosas de papel",
    "event favors",
    "recuerditos para eventos",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["es_US"],
    title: "WeMark | Personalized Handmade Gifts in Miami",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "WeMark | Personalized Handmade Gifts in Miami",
    description: SITE_DESCRIPTION,
  },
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
